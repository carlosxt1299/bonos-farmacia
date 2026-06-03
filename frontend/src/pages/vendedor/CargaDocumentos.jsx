import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  FileText, 
  Image as ImageIcon, 
  UploadCloud, 
  X, 
  Loader2, 
  Plus,
  ClipboardPaste,
  ArrowRight
} from 'lucide-react';
import api from '../../api/api';

const CargaDocumentos = () => {
  const [cierrePdf, setCierrePdf] = useState(null);
  const [fotosFacturas, setFotosFacturas] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActivePdf, setDragActivePdf] = useState(false);
  const [dragActiveImg, setDragActiveImg] = useState(false);

  // Manejar el pegado de imágenes
  useEffect(() => {
    const handlePaste = (e) => {
      const items = e.clipboardData.items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          const file = new File([blob], `screenshot_${Date.now()}.png`, { type: blob.type });
          setFotosFacturas(prev => [...prev, file]);
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleFile = (files, type) => {
    if (type === 'pdf') {
      const pdf = files[0];
      if (pdf?.type === 'application/pdf') {
        setCierrePdf(pdf);
      } else {
        alert("Por favor sube un archivo PDF válido");
      }
    } else {
      const validImages = Array.from(files).filter(f => f.type.startsWith('image/'));
      setFotosFacturas(prev => [...prev, ...validImages]);
    }
  };

  const removeFoto = (index) => {
    setFotosFacturas(prev => prev.filter((_, i) => i !== index));
  };

  const processAll = async () => {
    if (!cierrePdf || fotosFacturas.length === 0) return;
    setIsProcessing(true);
    
    const formData = new FormData();
    formData.append('pdf_corte', cierrePdf);
    fotosFacturas.forEach(foto => {
      formData.append('imagenes_facturas', foto);
    });

    try {
      const response = await api.post('/api/vendedor/procesar', formData, {
        headers: { 
          'Content-Type': 'multipart/form-data'
        }
      });
      alert(`Proceso Finalizado: Se registraron ${response.data.bonos_guardados} bonos exitosamente.`);
      setCierrePdf(null);
      setFotosFacturas([]);
    } catch (err) {
      alert("Error al procesar: " + (err.response?.data?.detail || err.message));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 md:space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700 px-4 md:px-0">
      
      {/* SECCIÓN 1: CIERRE PDF */}
      <section className="space-y-4">
        <div className="flex items-center gap-3 md:ml-4">
           <div className={`p-2 rounded-lg ${cierrePdf ? 'bg-green-100 text-green-600' : 'bg-blue-600 text-white'}`}>
              <FileText size={20} />
           </div>
           <h3 className="text-lg md:text-xl font-black text-slate-800 tracking-tight">1. Cierre de Caja (PDF)</h3>
           {cierrePdf && <span className="bg-green-50 text-green-600 text-[9px] md:text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest border border-green-100">Listo</span>}
        </div>

        <div 
          onDragEnter={() => setDragActivePdf(true)}
          onDragLeave={() => setDragActivePdf(false)}
          onDragOver={(e) => { e.preventDefault(); setDragActivePdf(true); }}
          onDrop={(e) => { e.preventDefault(); setDragActivePdf(false); handleFile(e.dataTransfer.files, 'pdf'); }}
          className={`relative bg-white border-2 border-dashed rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-8 transition-all duration-300 ${dragActivePdf ? 'border-blue-500 bg-blue-50/30' : 'border-slate-200 hover:border-slate-300'} ${cierrePdf ? 'border-green-200 bg-green-50/10' : ''}`}
        >
          {!cierrePdf ? (
            <div className="flex flex-col items-center justify-center py-4 md:py-6 text-center">
              <UploadCloud size={32} className="text-slate-300 mb-3 md:mb-4" />
              <p className="text-xs md:text-sm font-bold text-slate-500 mb-4">Arrastra el archivo de cierre aquí</p>
              <input type="file" id="pdf-upload" className="hidden" accept=".pdf" onChange={(e) => handleFile(e.target.files, 'pdf')} />
              <label htmlFor="pdf-upload" className="bg-slate-900 text-white px-5 md:px-6 py-2 md:py-2.5 rounded-xl font-black text-[10px] md:text-xs cursor-pointer hover:bg-black transition-all shadow-lg active:scale-95">
                Seleccionar PDF
              </label>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-slate-50 p-3 md:p-4 rounded-xl md:rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
                <div className="bg-white p-2.5 md:p-3 rounded-lg md:rounded-xl shadow-sm text-red-500 flex-shrink-0"><FileText size={20} className="md:w-6 md:h-6"/></div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-xs md:text-sm font-black text-slate-700 truncate max-w-[150px] sm:max-w-xs">{cierrePdf.name}</span>
                  <span className="text-[8px] md:text-[10px] text-slate-400 font-bold uppercase tracking-widest">Documento Cargado</span>
                </div>
              </div>
              <button onClick={() => setCierrePdf(null)} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                <X size={18} md:size={20} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECCIÓN 2: FOTOS DE FACTURAS */}
      <section className={`space-y-4 transition-opacity duration-500 ${!cierrePdf ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
        <div className="flex items-center gap-3 md:ml-4">
           <div className={`p-2 rounded-lg ${fotosFacturas.length > 0 ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}>
              <ImageIcon size={20} />
           </div>
           <h3 className="text-lg md:text-xl font-black text-slate-800 tracking-tight">2. Fotos de Facturas</h3>
           <span className="bg-slate-100 text-slate-500 text-[9px] md:text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest">{fotosFacturas.length} seleccionadas</span>
        </div>

        <div 
          onDragEnter={() => setDragActiveImg(true)}
          onDragLeave={() => setDragActiveImg(false)}
          onDragOver={(e) => { e.preventDefault(); setDragActiveImg(true); }}
          onDrop={(e) => { e.preventDefault(); setDragActiveImg(false); handleFile(e.dataTransfer.files, 'image'); }}
          className={`bg-white border-2 border-dashed rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-10 transition-all duration-300 ${dragActiveImg ? 'border-blue-500 bg-blue-50/30' : 'border-slate-200 hover:border-slate-300'}`}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {fotosFacturas.map((foto, idx) => (
              <div key={idx} className="relative aspect-[4/5] bg-slate-50 rounded-[1.2rem] md:rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm group">
                <img src={URL.createObjectURL(foto)} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <button 
                  onClick={() => removeFoto(idx)} 
                  className="absolute top-2 md:top-3 right-2 md:right-3 bg-white/90 backdrop-blur-md p-1 md:p-1.5 rounded-full text-red-500 shadow-xl opacity-100 md:opacity-0 group-hover:opacity-100 transition-all scale-90 md:scale-75 md:group-hover:scale-100"
                >
                  <X size={12} md:size={14} strokeWidth={3} />
                </button>
              </div>
            ))}
            
            <label className="aspect-[4/5] border-2 border-dashed border-slate-100 bg-slate-50/50 rounded-[1.2rem] md:rounded-[2rem] flex flex-col items-center justify-center gap-2 md:gap-3 cursor-pointer hover:bg-white hover:border-blue-200 transition-all group/add shadow-inner">
              <input type="file" multiple accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files, 'image')} />
              <div className="bg-white p-3 md:p-4 rounded-xl md:rounded-2xl text-slate-300 group-hover/add:text-blue-600 group-hover/add:shadow-lg transition-all">
                <Plus size={24} md:size={32} />
              </div>
              <div className="flex flex-col items-center px-2 text-center">
                <span className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Añadir Fotos</span>
                <span className="text-[7px] md:text-[8px] font-bold text-slate-300 uppercase mt-1 hidden sm:block">o pega captura</span>
              </div>
            </label>
          </div>

          {fotosFacturas.length > 0 && (
            <div className="mt-8 md:mt-12 flex flex-col items-center border-t border-slate-50 pt-8 md:pt-10 animate-in fade-in slide-in-from-bottom-2">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 md:px-6 py-2 md:py-2.5 rounded-full mb-6 md:mb-8 border border-blue-100">
                <ClipboardPaste size={14} md:size={16} />
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.15em] md:tracking-[0.2em]">¡Lote listo!</span>
              </div>
              <button 
                onClick={processAll}
                disabled={isProcessing}
                className="w-full max-w-sm px-6 md:px-10 py-4 md:py-5 bg-slate-900 text-white rounded-2xl md:rounded-[2rem] font-black text-xs md:text-sm shadow-xl md:shadow-2xl shadow-slate-200 hover:bg-black hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:translate-y-0"
              >
                {isProcessing ? <Loader2 className="animate-spin" size={18} /> : <ArrowRight size={18} md:size={20} />}
                {isProcessing ? 'Procesando con IA...' : 'Iniciar Validación Cruzada'}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default CargaDocumentos;
