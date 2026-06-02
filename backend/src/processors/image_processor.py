import os
import google.generativeai as genai
import json
import re
from datetime import datetime

class ImageProcessor:
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        genai.configure(api_key=self.api_key)
        self.model = genai.GenerativeModel('gemini-flash-latest')

    def process_image(self, image_bytes):
        import base64
        image_base64 = base64.b64encode(image_bytes).decode('utf-8')
        prompt = "Analiza la imagen de facturas y devuelve JSON {facturas: [{serie, correlativo, fecha, vendedor, total}]}"
        response = self.model.generate_content([{"mime_type": "image/jpeg", "data": image_base64}, prompt])
        try:
            data = json.loads(re.search(r'\{.*\}', response.text, re.DOTALL).group())
            facturas = data.get('facturas', [])
            return [type('f', (object,), {**f, 'fecha': datetime.now()}) for f in facturas]
        except: return []
