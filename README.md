# Control de Bonos Farmacia: Automatización Inteligente con IA

[![Stack](https://img.shields.io/badge/Stack-FastAPI%20%7C%20React%20%7C%20Gemini%20%7C%20Django-blue)](#)

## 🎯 Resumen del Proyecto
Este sistema es una **Solución Full-Stack de Interoperabilidad** diseñada para digitalizar la gestión de bonos farmacéuticos en entornos donde no existe acceso directo a las bases de datos centrales (ERP/POS). 

El proyecto actúa como un **puente de digitalización**, transformando documentos no estructurados (fotografías de facturas y reportes PDF) en registros validados y accionables mediante Inteligencia Artificial.

## 🧠 Implementación de IA Aplicada
Para este proyecto, el foco principal fue la **automatización de tareas de bajo valor**:
- **Visión Artificial con LLMs:** Integración de `Gemini-Flash` para la extracción de datos estructurados (JSON) desde imágenes, eliminando la necesidad de OCRs tradicionales y reglas rígidas de parsing.
- **Sincronización Inteligente:** Implementación de algoritmos de **Fuzzy Matching** (búsqueda difusa) para reconciliar descripciones de productos entre reportes de venta y catálogos maestros, manejando discrepancias de texto y errores tipográficos automáticamente.
- **Workflow de Agente:** El desarrollo fue optimizado utilizando flujos de trabajo asistidos por agentes de IA para la generación de código modular y pruebas unitarias.

## 🛠️ Stack Tecnológico
- **Backend:** FastAPI (Asíncrono), Django ORM (Integridad de datos), MySQL.
- **Frontend:** React 19, Tailwind CSS 4, Vite 6.
- **IA/ML:** Google Generative AI SDK, TheFuzz (Algoritmos Levenshtein).
- **DevOps:** Docker & Docker Compose para despliegue consistente.

## 🚀 Funcionalidades Clave
1. **Carga Multimodal:** Procesamiento simultáneo de PDF (Cierres de caja) e imágenes (Facturas físicas).
2. **Dashboard de KPIs:** Visualización en tiempo real de bonos acumulados, semanales y mensuales.
3. **Gestión Administrativa:** Control total sobre el catálogo de productos y usuarios.
4. **Validación de Integridad:** Prevención de duplicidad de facturas mediante llaves únicas compuestas.

---
*Este proyecto es parte de mi portafolio profesional como Especialista en IA Aplicada.*
