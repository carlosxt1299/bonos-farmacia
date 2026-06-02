# 🚀 Deployment a Producción - v1.1

## Problema en v1.0
- ❌ Puerto BD incorrecto (3310 en lugar de 3306)
- ❌ Frontend sin VITE_API_URL compilado
- ❌ Backend con imports incompletos
- ❌ Error: "Error al conectar con el servidor"

## Solución en v1.1
- ✅ Puerto BD: 3306
- ✅ Frontend compilado con VITE_API_URL=https://api.cxuct.com
- ✅ Backend con todos los imports
- ✅ Nginx configurado para React Router
- ✅ SQL de inicialización automático

---

## 📋 Pasos en el VPS

### Opción 1: Script Automático (RECOMENDADO)

```bash
# Ir al directorio del proyecto
cd /ruta/a/docker-compose-vps.yml

# Descargar el script
wget https://raw.githubusercontent.com/tu-repo/deploy-vps.sh
chmod +x deploy-vps.sh

# Ejecutar
./deploy-vps.sh
```

### Opción 2: Comandos Manuales

```bash
# 1. Conectarse al VPS
ssh root@<IP_DEL_VPS>

# 2. Ir al directorio
cd /ruta/a/docker-compose-vps.yml

# 3. Ver estado actual
docker ps --format "table {{.Image}}\t{{.Names}}"

# 4. Detener
docker compose -f docker-compose-vps.yml down

# 5. Descargar v1.1
docker compose -f docker-compose-vps.yml pull

# 6. Levantar
docker compose -f docker-compose-vps.yml up -d

# 7. Verificar
docker ps
docker logs bonos_backend
```

---

## ✅ Verificaciones post-deployment

### Verificar que los contenedores estén corriendo
```bash
docker ps | grep bonos
```

Debe mostrar 3 contenedores:
- `bonos_mysql`
- `bonos_backend` 
- `bonos_frontend`

### Ver que la BD tiene datos
```bash
docker exec bonos_mysql mysql -u user -ppassword bonos_db -e "SELECT id, username, es_admin FROM usuarios;"
```

Resultado esperado:
```
id  username   es_admin
1   admin      1
2   vendedor1  0
```

### Probar login en el API
```bash
# Local (dentro del VPS)
curl -X POST http://localhost:8005/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

Resultado esperado:
```json
{
  "access_token": "eyJ...",
  "token_type": "bearer",
  "user": {
    "username": "admin",
    "es_admin": true
  }
}
```

### Ver logs si hay problemas
```bash
# Backend
docker logs bonos_backend -f

# Frontend
docker logs bonos_frontend -f

# MySQL
docker logs bonos_mysql -f
```

---

## 📌 Credenciales Actuales

**Usuario Admin:**
- Username: `admin`
- Password: `admin123`
- Rol: ADMIN ✓

**Usuario Vendedor:**
- Username: `vendedor1`
- Password: (la del backup original)
- Rol: VENDEDOR

---

## 🔗 URLs en Producción

| Servicio | URL |
|----------|-----|
| Frontend | https://bonosfarmacia.cxuct.com |
| Backend API | https://api.cxuct.com |
| API Docs | https://api.cxuct.com/docs |

---

## 🐛 Troubleshooting

### Error: "Error al conectar con el servidor"
**Posibles causas:**
1. Frontend no puede alcanzar https://api.cxuct.com
2. Backend no está corriendo
3. CORS headers no están presentes

**Solución:**
```bash
# Ver logs del backend
docker logs bonos_backend

# Verificar que backend está respondiendo
curl http://localhost:8005/api/health
```

### Error: "Usuario o contraseña incorrectos"
**Posibles causas:**
1. BD no inicializó con los datos
2. Usuario no existe en BD

**Solución:**
```bash
# Recrear usuario admin
docker exec bonos_backend python -c "
import os
os.environ['DB_HOST'] = 'db'
os.environ['DB_PORT'] = '3306'
os.environ['DB_NAME'] = 'bonos_db'
os.environ['DB_USER'] = 'user'
os.environ['DB_PASSWORD'] = 'password'

import django
import pymysql
pymysql.install_as_MySQLdb()
from django.conf import settings

settings.configure(
    DEBUG=True,
    DATABASES={
        'default': {
            'ENGINE': 'django.db.backends.mysql',
            'NAME': 'bonos_db',
            'USER': 'user',
            'PASSWORD': 'password',
            'HOST': 'db',
            'PORT': 3306,
        }
    },
    INSTALLED_APPS=['django.contrib.contenttypes', 'django.contrib.auth', 'src.models'],
    USE_TZ=False,
    SECRET_KEY='secret-key'
)
django.setup()

from src.models.models import Usuario
from django.contrib.auth.hashers import make_password

user, _ = Usuario.objects.update_or_create(
    username='admin',
    defaults={
        'password': make_password('admin123'),
        'es_admin': True,
        'activo': True
    }
)
print('✓ Usuario admin recreado')
"
```

---

## 📝 Resumen de Cambios v1.0 → v1.1

**Backend Docker:**
- ✅ Corregido puerto BD (3306)
- ✅ Agregado asgiref a requirements.txt
- ✅ Import sync_to_async al inicio

**Frontend Docker:**
- ✅ ARG VITE_API_URL en Dockerfile
- ✅ nginx.conf para React Router
- ✅ Compilado con VITE_API_URL=https://api.cxuct.com

**docker-compose-vps.yml:**
- ✅ Images actualizado a v1.1
- ✅ Volumen backup_maestra.sql para inicialización
- ✅ Variables de ambiente correctas

---

**Última actualización:** 22 de mayo de 2026
**Estado:** ✅ Listo para producción
