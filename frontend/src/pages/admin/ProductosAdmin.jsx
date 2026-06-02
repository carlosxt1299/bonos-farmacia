import React, { useState, useEffect } from 'react';
import api from '../../api/api';
import { Plus, Edit2, Trash2, Save, X, Search } from 'lucide-react';

const ProductosAdmin = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProducto, setCurrentProducto] = useState(null); // null para nuevo, obj para editar
  const [formData, setFormData] = useState({ codigo: '', descripcion: '', bono: '' });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    try {
      const response = await api.get('/api/admin/productos');
      setProductos(response.data);
    } catch (err) {
      console.error("Error al cargar productos", err);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (prod = null) => {
    if (prod) {
      setCurrentProducto(prod);
      setFormData({ codigo: prod.codigo, descripcion: prod.descripcion, bono: prod.bono });
    } else {
      setCurrentProducto(null);
      setFormData({ codigo: '', descripcion: '', bono: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ codigo: '', descripcion: '', bono: '' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/admin/productos', formData);
      closeModal();
      fetchProductos();
    } catch (err) {
      alert("Error al guardar producto");
    }
  };

  const handleDelete = async (codigo) => {
    if (!window.confirm("¿Estás seguro de eliminar este producto?")) return;
    try {
      await api.delete(`/api/admin/productos/${codigo}`);
      fetchProductos();
    } catch (err) {
      alert("Error al eliminar");
    }
  };

  const filtered = productos.filter(p => 
    p.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.codigo.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200/60 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="px-10 py-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/50">
          <div className="flex flex-col">
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Catálogo de Productos</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Lista Maestra de Bonificaciones</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Filtrar por nombre..." 
                className="pl-11 pr-6 py-2.5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/10 w-64 text-sm font-medium transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              onClick={() => openModal()}
              className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-2xl hover:bg-black transition-all text-sm font-black shadow-xl shadow-slate-200 active:scale-95"
            >
              <Plus size={18} strokeWidth={3} />
              <span>Nuevo SKU</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-10 py-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.25em]">Referencia</th>
                <th className="px-10 py-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.25em]">Descripción del Producto</th>
                <th className="px-10 py-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] text-right">Monto Bono</th>
                <th className="px-10 py-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan="4" className="text-center py-24 text-slate-300 font-bold uppercase tracking-widest text-xs animate-pulse">Consultando MySQL...</td></tr>
              ) : (
                filtered.map((prod, idx) => (
                  <tr key={prod.id_producto} className={`hover:bg-slate-50/80 transition-colors group ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/20'}`}>
                    <td className="px-10 py-4">
                      <span className="text-xs font-bold text-slate-400 font-mono tracking-tighter group-hover:text-blue-500 transition-colors">
                        #{prod.codigo}
                      </span>
                    </td>
                    <td className="px-10 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-slate-800 leading-snug">
                          {prod.descripcion.charAt(0).toUpperCase() + prod.descripcion.slice(1).toLowerCase()}
                        </span>
                        <div className="flex items-center gap-1.5">
                           <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
                           <span className="text-[9px] font-black text-green-600 uppercase tracking-wider">Activo</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-4 text-right">
                      <div className="inline-flex flex-col items-end">
                        <div className="flex items-baseline gap-1">
                          <span className="text-xs font-medium text-slate-400">Q</span>
                          <span className="text-lg font-bold text-slate-900 tracking-tighter">
                            {parseFloat(prod.bono).toFixed(2)}
                          </span>
                        </div>
                        <div className="w-full h-0.5 bg-green-400/30 rounded-full group-hover:bg-green-400 transition-colors"></div>
                      </div>
                    </td>
                    <td className="px-10 py-4">
                      <div className="flex justify-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                        <button 
                          onClick={() => openModal(prod)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        >
                          <Edit2 size={15} strokeWidth={2}/>
                        </button>
                        <button 
                          onClick={() => handleDelete(prod.codigo)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 size={15} strokeWidth={2}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL DE EDICIÓN / CREACIÓN - FIJO AL CENTRO DE LA PANTALLA */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-x-hidden overflow-y-auto outline-none focus:outline-none">
          {/* Backdrop/Fondo oscuro fijo */}
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
            onClick={closeModal}
          ></div>

          {/* Contenedor del Modal */}
          <div className="relative w-full max-w-lg mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/20 transform transition-all animate-in zoom-in-95 duration-300 ease-out border border-white/20">
            <div className="p-8 sm:p-10">
              <div className="flex justify-between items-center mb-8">
                <div className="flex flex-col">
                   <h3 className="text-3xl font-black text-gray-900 tracking-tight">
                    {currentProducto ? 'Editar Datos' : 'Nuevo Ingreso'}
                  </h3>
                  <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">Gestión Maestra</p>
                </div>
                <button 
                  onClick={closeModal} 
                  className="text-gray-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-2xl transition-all duration-200"
                >
                  <X size={28} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="group">
                  <label className="block text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 ml-1">Código Identificador</label>
                  <input 
                    className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent group-focus-within:border-blue-500/20 group-focus-within:bg-white rounded-2xl focus:ring-0 transition-all font-mono text-lg text-gray-700 shadow-inner"
                    value={formData.codigo}
                    onChange={e => setFormData({...formData, codigo: e.target.value})}
                    placeholder="0000"
                    required
                  />
                </div>
                
                <div className="group">
                  <label className="block text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 ml-1">Nombre Comercial</label>
                  <textarea 
                    className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent group-focus-within:border-blue-500/20 group-focus-within:bg-white rounded-2xl focus:ring-0 transition-all min-h-[120px] text-gray-800 font-medium shadow-inner resize-none"
                    value={formData.descripcion}
                    onChange={e => setFormData({...formData, descripcion: e.target.value})}
                    placeholder="Ej: Aspirina 100mg Caja x 20..."
                    required
                  />
                </div>

                <div className="group">
                  <label className="block text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 ml-1">Monto del Bono</label>
                  <div className="relative">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
                       <span className="text-xl font-black text-blue-600/30 mr-2">Q</span>
                    </div>
                    <input 
                      type="number"
                      step="0.01"
                      className="w-full pl-12 pr-6 py-4 bg-gray-50 border-2 border-transparent group-focus-within:border-blue-500/20 group-focus-within:bg-white rounded-2xl focus:ring-0 transition-all font-black text-blue-600 text-2xl shadow-inner"
                      value={formData.bono}
                      onChange={e => setFormData({...formData, bono: e.target.value})}
                      placeholder="0.00"
                      required
                    />
                  </div>
                </div>

                <div className="pt-6 flex gap-4">
                  <button 
                    type="button"
                    onClick={closeModal}
                    className="flex-1 px-6 py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold hover:bg-gray-200 transition-all active:scale-95"
                  >
                    Cerrar
                  </button>
                  <button 
                    type="submit"
                    className="flex-[2] px-6 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-600/30 hover:bg-blue-700 hover:-translate-y-0.5 transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    <Save size={22} />
                    {currentProducto ? 'Actualizar Registro' : 'Confirmar Ingreso'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductosAdmin;
