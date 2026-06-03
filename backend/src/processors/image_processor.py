import os
import google.generativeai as genai
import json
import re
from datetime import datetime
import logging

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ImageProcessor:
    def __init__(self):
        # Intentar con ambas variables para máxima compatibilidad con el SDK
        self.api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("GEMINI_API_KEY")
        if not self.api_key:
            logger.warning("No se encontró GOOGLE_API_KEY ni GEMINI_API_KEY")
        
        genai.configure(api_key=self.api_key)
        self.model = genai.GenerativeModel('gemini-3.5-flash')

    def process_image(self, image_bytes):
        if not self.api_key:
            logger.error("No se puede procesar la imagen: GEMINI_API_KEY no configurada")
            return []

        import base64
        try:
            image_base64 = base64.b64encode(image_bytes).decode('utf-8')
            prompt = "Analiza la imagen de facturas y devuelve JSON {facturas: [{serie, correlativo, fecha, vendedor, total}]}"
            
            logger.info("Enviando imagen a Gemini para procesamiento...")
            response = self.model.generate_content([
                {"mime_type": "image/jpeg", "data": image_base64}, 
                prompt
            ])
            
            # Verificar si la respuesta fue exitosa
            if not response or not response.text:
                logger.error("Gemini devolvió una respuesta vacía")
                return []

            logger.info(f"Respuesta recibida de Gemini (longitud: {len(response.text)})")
            
            # Extraer JSON de la respuesta
            match = re.search(r'\{.*\}', response.text, re.DOTALL)
            if not match:
                logger.error(f"No se encontró un JSON válido en la respuesta: {response.text[:100]}...")
                return []
                
            data = json.loads(match.group())
            facturas = data.get('facturas', [])
            
            # Formatear resultados
            results = []
            for f in facturas:
                # Asegurar que los campos necesarios existan
                results.append(type('f', (object,), {
                    'serie': f.get('serie', ''),
                    'correlativo': f.get('correlativo', ''),
                    'vendedor': f.get('vendedor', ''),
                    'total': f.get('total', 0),
                    'fecha': datetime.now() # O usar f.get('fecha') si viene en formato adecuado
                }))
            
            return results
        except Exception as e:
            logger.error(f"Error procesando imagen con Gemini: {str(e)}")
            return []
