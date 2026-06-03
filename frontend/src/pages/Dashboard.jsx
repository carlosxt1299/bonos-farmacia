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
  UploadCloud,
  Menu,
  X
} from 'lucide-react';
import api from '../api/api';
import ProductosAdmin from './admin/ProductosAdmin';
import BonosAdmin from './admin/BonosAdmin';
import CargaDocumentos from './vendedor/CargaDocumentos';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('inicio');
  const [stats, setStats] = useState({ semanal: 0, mensual: 0, skus: 0 });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
    { id: 'inicio', label: 'Inicio', icon: <LayoutDashboard size={20} />, roles: ['admin', 'vendedor'] },
    { id: 'productos', label: 'Productos', icon: <Settings size={20} />, roles: ['admin'] },
    { id: 'bonos', label: 'Historial', icon: <ClipboardList size={20} />, roles: ['admin'] },
    { id: 'cargar', label: 'Registrar', icon: <UploadCloud size={20} />, roles: ['admin', 'vendedor'] },
  ];

  const filteredMenu = menuItems.filter(item => 
    item.roles.includes(user?.es_admin ? 'admin' : 'vendedor')
  );

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
      {/* Sidebar Overlay (Mobile) */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 w-72 bg-white border-r border-slate-100 flex flex-col z-50 transition-transform duration-300 transform
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0
      `}>
        <div className="p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-200">
                <FileText className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-800 tracking-tight">BONOS</h1>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-1">Sistema Interno</p>
              </div>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400">
              <X size={24} />
            </button>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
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
              {activeTab === item.id && <ChevronRight size={16} className="ml-auto text-blue-400 hidden lg:block" />}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-50 mb-16 lg:mb-0">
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
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="h-20 lg:h-24 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-4 sm:px-8 lg:px-12 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={toggleSidebar} className="p-2 -ml-2 text-slate-600 lg:hidden">
              <Menu size={24} />
            </button>
            <h2 className="text-xl lg:text-2xl font-black text-slate-800 tracking-tight truncate">
              {menuItems.find(m => m.id === activeTab)?.label}
            </h2>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-6">
             <div className="hidden sm:flex flex-col items-end">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Estado</span>
                <div className="flex items-center gap-2">
                   <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                   <span className="text-[11px] font-bold text-slate-700 uppercase tracking-tighter">En Línea</span>
                </div>
             </div>
             <div className="lg:hidden h-10 w-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-lg">
                {user?.username?.substring(0,1).toUpperCase()}
             </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 pb-32 lg:pb-12">
          {activeTab === 'inicio' && (
            <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-700">
               {/* Dashboard Stats */}
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  <div className="bg-white p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group">
                     <div className="bg-blue-50 text-blue-600 p-3 lg:p-4 rounded-xl lg:rounded-2xl w-fit mb-4 lg:mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                        <ClipboardList size={20} />
                     </div>
                     <p className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Comisión Semanal</p>
                     <h3 className="text-2xl lg:text-4xl font-black text-slate-800 tracking-tighter">Q {stats.semanal?.toFixed(2)}</h3>
                  </div>
                  <div className="bg-white p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group">
                     <div className="bg-purple-50 text-purple-600 p-3 lg:p-4 rounded-xl lg:rounded-2xl w-fit mb-4 lg:mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-500">
                        <Users size={20} />
                     </div>
                     <p className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Meta Mensual</p>
                     <h3 className="text-2xl lg:text-4xl font-black text-slate-800 tracking-tighter">Q {stats.mensual?.toFixed(2)}</h3>
                  </div>
                  <div className="bg-white p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group sm:col-span-2 lg:col-span-1">
                     <div className="bg-emerald-50 text-emerald-600 p-3 lg:p-4 rounded-xl lg:rounded-2xl w-fit mb-4 lg:mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-500">
                        <Settings size={20} />
                     </div>
                     <p className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">SKUs Activos</p>
                     <h3 className="text-2xl lg:text-4xl font-black text-slate-800 tracking-tighter">{stats.skus}</h3>
                  </div>
               </div>

               {/* Welcome Card */}
               <div className="bg-slate-900 rounded-[2rem] lg:rounded-[3rem] p-8 lg:p-12 text-white relative overflow-hidden group shadow-2xl shadow-slate-300">
                  <div className="absolute top-0 right-0 w-64 lg:w-96 h-64 lg:h-96 bg-blue-600/20 rounded-full blur-[80px] lg:blur-[100px] -mr-32 lg:-mr-48 -mt-32 lg:-mt-48 transition-all duration-700 group-hover:scale-150"></div>
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-8">
                     <div className="space-y-3 lg:space-y-4 text-center md:text-left">
                        <span className="inline-block bg-blue-500/20 text-blue-300 px-4 py-1 rounded-full text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] border border-blue-500/30">Módulo de Bienvenida</span>
                        <h3 className="text-3xl lg:text-5xl font-black tracking-tighter leading-tight">
                           Hola de nuevo,<br/>
                           {user?.username} 👋
                        </h3>
                        <p className="text-slate-400 text-sm lg:text-base font-medium max-w-md">
                           Tu panel está actualizado con los últimos movimientos de hoy. Recuerda que los bonos se procesan automáticamente mediante nuestra IA de validación.
                        </p>
                     </div>
                     <button 
                        onClick={() => setActiveTab('cargar')}
                        className="w-full md:w-auto bg-white text-slate-900 px-8 lg:px-10 py-4 lg:py-5 rounded-2xl lg:rounded-[2rem] font-black text-xs lg:text-sm uppercase tracking-widest hover:bg-blue-50 transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-blue-500/20 active:scale-95"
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

        {/* Bottom Navigation (Mobile) */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 flex items-center justify-around px-2 py-3 z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 p-2 transition-all duration-300 ${
                activeTab === item.id ? 'text-blue-600' : 'text-slate-400'
              }`}
            >
              <div className={`p-2 rounded-xl transition-all ${activeTab === item.id ? 'bg-blue-50' : ''}`}>
                {React.cloneElement(item.icon, { size: 22 })}
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest">{item.label.split(' ')[0]}</span>
              {activeTab === item.id && <div className="h-1 w-4 bg-blue-600 rounded-full mt-0.5" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
