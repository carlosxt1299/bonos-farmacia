import React, { useState, useEffect } from 'react';
import api from '../../api/api';
import { Search, Filter, Calendar, User, Download, RefreshCcw } from 'lucide-react';

const BonosAdmin = () => {
  const [bonos, setBonos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ vendedor: '', fecha_inicio: '', fecha_fin: '' });

  useEffect(() => {
    fetchBonos();
  }, []);

  const fetchBonos = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.vendedor) params.append('vendedor', filters.vendedor);
      if (filters.fecha_inicio) params.append('fecha_inicio', filters.fecha_inicio);
      if (filters.fecha_fin) params.append('fecha_fin', filters.fecha_fin);

      const response = await api.get(`/api/admin/bonos?${params.toString()}`);
      setBonos(response.data);
    } catch (err) {
      console.error("Error al cargar bonos", err);
    } finally {
      setLoading(false);
    }
  };

  const totalComisiones = bonos.reduce((sum, b) => sum + parseFloat(b.monto_total_bono), 0);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Filtros */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Vendedor</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500" 
              placeholder="Nombre..."
              value={filters.vendedor}
              onChange={e => setFilters({...filters, vendedor: e.target.value})}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Desde</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="date" 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500"
              value={filters.fecha_inicio}
              onChange={e => setFilters({...filters, fecha_inicio: e.target.value})}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Hasta</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="date" 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500"
              value={filters.fecha_fin}
              onChange={e => setFilters({...filters, fecha_fin: e.target.value})}
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={fetchBonos}
            className="flex-1 bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-black transition-colors text-sm font-bold flex items-center justify-center gap-2"
          >
            <Filter size={16} /> Filtrar
          </button>
          <button className="bg-gray-100 p-2 rounded-xl hover:bg-gray-200 transition-colors text-gray-600">
            <Download size={20} />
          </button>
        </div>
      </div>

      {/* Resumen Rápido */}
      <div className="bg-blue-600 p-6 rounded-3xl text-white flex justify-between items-center shadow-lg shadow-blue-200">
        <div>
          <p className="text-blue-100 text-sm font-bold uppercase tracking-widest">Total Comisiones Filtradas</p>
          <h3 className="text-4xl font-black">Q {totalComisiones.toLocaleString(undefined, {minimumFractionDigits: 2})}</h3>
        </div>
        <div className="bg-blue-500/20 p-4 rounded-2xl">
          <RefreshCcw size={32} />
        </div>
      </div>

      {/* Tabla de Bonos */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Factura</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Vendedor</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Producto</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Cant.</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Bono</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="7" className="text-center py-10 text-gray-400">Cargando registros...</td></tr>
              ) : bonos.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-10 text-gray-400">No se encontraron registros con los filtros aplicados.</td></tr>
              ) : (
                bonos.map((bono, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full mr-2">{bono.serie_factura}</span>
                      <span className="font-mono text-sm">{bono.correlativo_factura}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{bono.fecha_factura}</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{bono.vendedor}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-[200px] truncate">{bono.descripcion_producto}</td>
                    <td className="px-6 py-4 text-sm text-right font-medium">{bono.cantidad}</td>
                    <td className="px-6 py-4 text-sm text-right text-gray-500">Q{parseFloat(bono.monto_bono_unitario).toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-right font-black text-blue-600">Q{parseFloat(bono.monto_total_bono).toFixed(2)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BonosAdmin;
