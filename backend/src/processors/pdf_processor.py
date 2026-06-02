import re
import pdfplumber
from datetime import datetime

class PDFProcessor:
    def extract_text_from_pdf(self, pdf_path):
        text = ""
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                text += (page.extract_text() or "") + "\n"
        return text

    def process_corte_caja_pdf(self, pdf_path):
        text = self.extract_text_from_pdf(pdf_path)
        productos = []
        lines = text.split('\n')
        for line in lines:
            match = re.search(r'^(FEL[A-Z]*)\s+(\d+)\s+', line.strip())
            if match:
                corr = match.group(2)
                parts = line[match.end():].split()
                if len(parts) >= 4:
                    try:
                        cant = float(parts[-3])
                        total = float(parts[-1])
                        desc = " ".join(parts[:-4])
                        productos.append({'correlativo': corr, 'descripcion': desc, 'cantidad': cant, 'total': total})
                    except: pass
        return type('obj', (object,), {'productos': [type('p', (object,), p) for p in productos]})
