import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  LogOut, 
  LayoutDashboard, 
  FileText, 
  Image as ImageIcon, 
  Settings, 
  Users, 
  ChevronRight,
  ClipboardList,
  Search,
  Filter,
  UploadCloud
} from 'lucide-react';
import api from '../api/api';
import ProductosAdmin from './admin/ProductosAdmin';
import BonosAdmin from './admin/BonosAdmin';
import CargaDocumentos from './vendedor/CargaDocumentos';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('inicio');
  const [stats, setStats] = useState({ semanal: 0, mensual: 0, skus: 0 });

  useEffect(() => {
    if (activeTab === 'inicio') {
      fetchStats();
    }
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      const response = await api.get('/api/dashboard/stats');
      setStats(response.data);
    } catch (err) {
      console.error("Error al cargar estadísticas", err);
    }
  };

  const menuItems = [
    { id: 'inicio', label: 'Inicio', icon: <LayoutDashboard size={18} />, roles: ['admin', 'vendedor'] },
    { id: 'productos', label: 'Productos', icon: <Settings size={18} />, roles: ['admin'] },
    { id: 'bonos', label: 'Historial', icon: <ClipboardList size={18} />, roles: ['admin'] },
    { id: 'cargar', label: 'Registrar Ventas', icon: <UploadCloud size={18} />, roles: ['admin', 'vendedor'] },
  ];

  const filteredMenu = menuItems.filter(item => 
    item.roles.includes(user?.es_admin ? 'admin' : 'vendedor')
  );

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-slate-100 flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-200">
              <FileText className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight">BONOS</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-1">Sistema Interno</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-[1.5rem] transition-all duration-300 group ${
                activeTab === item.id 
                ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <span className={`${activeTab === item.id ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-600'}`}>
                {item.icon}
              </span>
              <span className="text-sm font-black tracking-tight">{item.label}</span>
              {activeTab === item.id && <ChevronRight size={16} className="ml-auto text-blue-400" />}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-50">
          <div className="bg-slate-50 p-4 rounded-3xl flex items-center gap-4 mb-4">
             <div className="h-10 w-10 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm font-black text-sm">
                {user?.username?.substring(0,2).toUpperCase()}
             </div>
             <div className="flex flex-col">
                <span className="text-xs font-black text-slate-700">{user?.username}</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{user?.es_admin ? 'Admin' : 'Vendedor'}</span>
             </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-4 px-6 py-4 text-red-500 font-black text-xs uppercase tracking-widest hover:bg-red-50 rounded-2xl transition-all"
          >
            <LogOut size={16} />
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="h-24 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-12 sticky top-0 z-10">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">
            {menuItems.find(m => m.id === activeTab)?.label}
          </h2>
          <div className="flex items-center gap-6">
             <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Estado del Servidor</span>
                <div className="flex items-center gap-2">
                   <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                   <span className="text-[11px] font-bold text-slate-700 uppercase tracking-tighter">En Línea</span>
                </div>
             </div>
          </div>
        </header>

        <main className="p-12">
          {activeTab === 'inicio' && (
            <div className="space-y-8 animate-in fade-in duration-700">
               {/* Dashboard Stats */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group">
                     <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl w-fit mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                        <ClipboardList size={24} />
                     </div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Comisión Semanal</p>
                     <h3 className="text-4xl font-black text-slate-800 tracking-tighter">Q {stats.semanal?.toFixed(2)}</h3>
                  </div>
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group">
                     <div className="bg-purple-50 text-purple-600 p-4 rounded-2xl w-fit mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-500">
                        <Users size={24} />
                     </div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Meta Mensual</p>
                     <h3 className="text-4xl font-black text-slate-800 tracking-tighter">Q {stats.mensual?.toFixed(2)}</h3>
                  </div>
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group">
                     <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl w-fit mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-500">
                        <Settings size={24} />
                     </div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">SKUs Activos</p>
                     <h3 className="text-4xl font-black text-slate-800 tracking-tighter">{stats.skus}</h3>
                  </div>
               </div>

               {/* Welcome Card */}
               <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden group shadow-2xl shadow-slate-300">
                  <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -mr-48 -mt-48 transition-all duration-700 group-hover:scale-150"></div>
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                     <div className="space-y-4">
                        <span className="bg-blue-500/20 text-blue-300 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-blue-500/30">Módulo de Bienvenida</span>
                        <h3 className="text-5xl font-black tracking-tighter leading-tight">
                           Hola de nuevo,<br/>
                           {user?.username} 👋
                        </h3>
                        <p className="text-slate-400 font-medium max-w-md">
                           Tu panel está actualizado con los últimos movimientos de hoy. Recuerda que los bonos se procesan automáticamente mediante nuestra IA de validación.
                        </p>
                     </div>
                     <button 
                        onClick={() => setActiveTab('cargar')}
                        className="bg-white text-slate-900 px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-blue-50 transition-all flex items-center gap-3 shadow-xl hover:shadow-blue-500/20 active:scale-95"
                     >
                        Registrar Ventas
                        <ChevronRight size={18} />
                     </button>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'productos' && <ProductosAdmin />}
          {activeTab === 'bonos' && <BonosAdmin />}
          {activeTab === 'cargar' && <CargaDocumentos />}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
