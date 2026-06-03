from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import jwt
from datetime import datetime, timedelta
import os
import sys
from asgiref.sync import sync_to_async
from dotenv import load_dotenv

# Cargar variables de entorno
load_dotenv()

# Añadir la carpeta actual al path para encontrar src
sys.path.insert(0, os.getcwd())

from src.services.database_service import setup_django

app = FastAPI(title="Sistema de Bonos - API")

# Configuración de CORS
origins = [
    "https://bonosfarmacia.cxuct.com",
    "http://localhost:8080",
    "http://localhost:5173",
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Inicializar Django ORM
setup_django()

# Importar después de inicializar
from src.models.models import Usuario, ProductoBono, RegistroBono
from django.contrib.auth.hashers import check_password

# JWT Config
SECRET_KEY = "control-bonos-farmacia-secret-2026"
ALGORITHM = "HS256"

from fastapi.security import OAuth2PasswordBearer

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login")

# Dependencia para obtener el usuario actual y validar admin
async def get_current_admin(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        if not payload.get("admin"):
            raise HTTPException(status_code=403, detail="No tienes permisos de administrador")
        return payload
    except Exception:
        raise HTTPException(status_code=401, detail="Token inválido o expirado")

class LoginRequest(BaseModel):
    username: str
    password: str

class ProductoRequest(BaseModel):
    codigo: str
    descripcion: str
    bono: float

@app.get("/api/admin/productos")
async def listar_productos(admin=Depends(get_current_admin)):
    productos = await sync_to_async(lambda: list(ProductoBono.objects.all().values()))()
    return productos

@app.post("/api/admin/productos")
async def crear_o_actualizar_producto(req: ProductoRequest, admin=Depends(get_current_admin)):
    producto, created = await sync_to_async(
        lambda: ProductoBono.objects.update_or_create(
            codigo=req.codigo,
            defaults={'descripcion': req.descripcion, 'bono': req.bono, 'activo': True}
        )
    )()
    return {"status": "success", "message": "Producto actualizado", "created": created}

@app.delete("/api/admin/productos/{codigo}")
async def eliminar_producto(codigo: str, admin=Depends(get_current_admin)):
    deleted_count, _ = await sync_to_async(
        lambda: ProductoBono.objects.filter(codigo=codigo).delete()
    )()
    if deleted_count == 0:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return {"status": "success", "message": "Producto eliminado"}

@app.get("/api/admin/bonos")
async def listar_bonos(
    vendedor: str = None, 
    fecha_inicio: str = None, 
    fecha_fin: str = None, 
    token: str = Depends(oauth2_scheme)
):
    # Validar admin (opcionalmente podrías usar get_current_admin)
    def get_filtered_bonos():
        queryset = RegistroBono.objects.all()
        if vendedor:
            queryset = queryset.filter(vendedor__icontains=vendedor)
        if fecha_inicio:
            queryset = queryset.filter(fecha_factura__gte=fecha_inicio)
        if fecha_fin:
            queryset = queryset.filter(fecha_factura__lte=fecha_fin)
        
        return list(queryset.values(
            'correlativo_factura', 'serie_factura', 'fecha_factura', 
            'vendedor', 'descripcion_producto', 'cantidad', 
            'monto_bono_unitario', 'monto_total_bono', 'fecha_procesamiento'
        ))
    
    bonos = await sync_to_async(get_filtered_bonos)()
    return bonos

from fastapi import UploadFile, File
from typing import List
import shutil

@app.post("/api/vendedor/procesar")
async def procesar_documentos(
    pdf_corte: UploadFile = File(...),
    imagenes_facturas: List[UploadFile] = File(...),
    token: str = Depends(oauth2_scheme)
):
    # 1. Crear directorio temporal para esta sesión
    session_id = datetime.now().strftime("%Y%m%d%H%M%S")
    upload_dir = f"app_uploads/{session_id}"
    os.makedirs(upload_dir, exist_ok=True)
    
    try:
        # 2. Guardar PDF de corte
        pdf_path = f"{upload_dir}/{pdf_corte.filename}"
        with open(pdf_path, "wb") as buffer:
            shutil.copyfileobj(pdf_corte.file, buffer)
            
        # 3. Guardar Imágenes
        img_paths = []
        for img in imagenes_facturas:
            img_path = f"{upload_dir}/{img.filename}"
            with open(img_path, "wb") as buffer:
                shutil.copyfileobj(img.file, buffer)
            img_paths.append(img_path)
            
        # 4. Llamar al motor de sincronización (importado dinámicamente o refactorizado)
        try:
            from src.processors.image_processor import ImageProcessor
            from src.processors.pdf_processor import PDFProcessor
            
            img_proc = ImageProcessor()
            pdf_proc = PDFProcessor()
            
            # Procesar PDF
            corte_data = pdf_proc.process_corte_caja_pdf(pdf_path)
            
            # Procesar Imágenes
            facturas_ocr = []
            for p in img_paths:
                with open(p, 'rb') as f:
                    facturas_ocr.extend(img_proc.process_image(f.read()))
            
            # Cruce y Guardado (Lógica de sincronizar.py adaptada)
            from src.models.models import ProductoBono, RegistroBono
            from django.db import transaction
            from thefuzz import fuzz
            
            maestra = await sync_to_async(lambda: list(ProductoBono.objects.filter(activo=True)))()
            productos_por_factura = {}
            for p in corte_data.productos:
                corr = str(p.correlativo).strip()
                if corr not in productos_por_factura: productos_por_factura[corr] = []
                productos_por_factura[corr].append(p)
                
            guardados = 0
            
            for f_ocr in facturas_ocr:
                corr = str(f_ocr.correlativo).strip()
                if corr in productos_por_factura:
                    ventas_agrupadas = {}
                    for p_corte in productos_por_factura[corr]:
                        desc_corte = p_corte.descripcion.upper()
                        maestra_item = None
                        mejor_score = 0
                        for item in maestra:
                            score = fuzz.token_set_ratio(item.descripcion.upper(), desc_corte)
                            if score > 88 and score > mejor_score:
                                mejor_score = score
                                maestra_item = item
                        
                        if maestra_item:
                            m_id = maestra_item.id_producto
                            if m_id not in ventas_agrupadas:
                                ventas_agrupadas[m_id] = {'item': maestra_item, 'cant': 0, 'desc': p_corte.descripcion}
                            ventas_agrupadas[m_id]['cant'] += int(p_corte.cantidad)
                    
                    # Persistencia
                    for m_id, data in ventas_agrupadas.items():
                        def save_registro():
                            r, created = RegistroBono.objects.get_or_create(
                                correlativo_factura=corr,
                                producto=data['item'],
                                defaults={
                                    'serie_factura': f_ocr.serie,
                                    'fecha_factura': f_ocr.fecha,
                                    'vendedor': f_ocr.vendedor,
                                    'descripcion_producto': data['desc'],
                                    'cantidad': data['cant'],
                                    'monto_bono_unitario': data['item'].bono,
                                    'monto_total_bono': data['item'].bono * data['cant'],
                                    'archivo_origen_imagen': "web_upload",
                                    'archivo_origen_pdf': pdf_corte.filename
                                }
                            )
                            return created
                        
                        if await sync_to_async(save_registro)():
                            guardados += 1
                            
            return {"status": "success", "bonos_guardados": guardados}
            
        except Exception as e:
            import logging
            logging.error(f"Error en el procesamiento de documentos: {str(e)}")
            raise HTTPException(
                status_code=500, 
                detail=f"Error procesando documentos: {str(e)}"
            )
            
    finally:
        # Limpieza (opcional, podrías querer guardar los archivos por auditoría)
        # shutil.rmtree(upload_dir)
        pass

@app.get("/api/dashboard/stats")
async def obtener_estadisticas(token: str = Depends(oauth2_scheme)):
    from django.db.models import Sum
    from django.utils import timezone
    from datetime import timedelta
    
    ahora = timezone.now()
    inicio_mes = ahora.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    inicio_semana = ahora - timedelta(days=ahora.weekday())
    inicio_semana = inicio_semana.replace(hour=0, minute=0, second=0, microsecond=0)

    def get_stats():
        # Acumulado Mes
        mes_total = RegistroBono.objects.filter(
            fecha_factura__gte=inicio_mes
        ).aggregate(total=Sum('monto_total_bono'))['total'] or 0
        
        # Acumulado Semana
        semana_total = RegistroBono.objects.filter(
            fecha_factura__gte=inicio_semana
        ).aggregate(total=Sum('monto_total_bono'))['total'] or 0
        
        # Conteo Productos
        skus_total = ProductoBono.objects.filter(activo=True).count()
        
        return {
            "semanal": float(semana_total),
            "mensual": float(mes_total),
            "skus": skus_total
        }

    stats = await sync_to_async(get_stats)()
    return stats

@app.get("/health")
def health():
    return {"status": "online"}

@app.post("/api/auth/login")
async def login(req: LoginRequest):
    # Envolver llamadas al ORM para entorno asíncrono
    user = await sync_to_async(
        lambda: Usuario.objects.filter(username=req.username, activo=True).first()
    )()
    
    if not user or not await sync_to_async(check_password)(req.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario o contraseña incorrectos"
        )
    
    # Crear token
    access_token_expires = timedelta(hours=24)
    expire = datetime.utcnow() + access_token_expires
    to_encode = {
        "sub": user.username,
        "admin": user.es_admin,
        "exp": expire
    }
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    
    return {
        "access_token": encoded_jwt,
        "token_type": "bearer",
        "user": {
            "username": user.username,
            "es_admin": user.es_admin
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8005)
