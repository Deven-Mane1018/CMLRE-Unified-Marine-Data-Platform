import React from 'react';
import type { ViewType } from '../types';
import { NAV_ITEMS } from '../constants';
import { Settings, LogOut, UploadCloud, FileText } from 'lucide-react';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  onUploadClick: () => void;
  onNewReportClick: () => void;
  onSettingsClick: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, onUploadClick, onNewReportClick, onSettingsClick }) => {
  const NavLink: React.FC<{ item: typeof NAV_ITEMS[0] }> = ({ item }) => {
    const isActive = currentView === item.id;
    return (
      <button
        onClick={() => setCurrentView(item.id)}
        className={`flex items-center w-full px-4 py-3 text-sm font-medium transition-all duration-300 ease-in-out group relative ${
          isActive
            ? 'text-cod-gray-950'
            : 'text-slate-300 hover:bg-cod-gray-950/30 hover:text-gold-400'
        }`}
      >
        <div className={`absolute inset-0 bg-gold-400 rounded-lg transition-all duration-300 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ zIndex: -1 }}></div>
        <div className={`absolute left-0 top-0 h-full w-1 bg-gold-500 transition-all duration-300 ${isActive ? 'scale-y-100' : 'scale-y-0'}`}></div>
        <item.icon className={`h-5 w-5 mr-4 transition-colors ${isActive ? 'text-cod-gray-950' : 'text-gold-500'}`} />
        <span className="truncate font-semibold">{item.label}</span>
      </button>
    );
  };

  return (
    <aside className="w-64 bg-cod-gray-900 flex-shrink-0 p-4 flex flex-col justify-between border-r border-gold-600/20 shadow-2xl">
      <div>
        <div className="flex items-center justify-center h-20 mb-6">
           <h2 className="text-3xl font-black tracking-widest text-gold-500">CMLRE</h2>
        </div>
        <nav className="space-y-3">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.id} item={item} />
          ))}
        </nav>

        <div className="mt-10">
          <h3 className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quick Actions</h3>
          <div className="space-y-2">
             <button onClick={onUploadClick} className="flex items-center w-full px-4 py-2.5 text-sm font-medium rounded-lg text-slate-400 hover:bg-cod-gray-950/30 hover:text-gold-400 transition-colors">
                <UploadCloud className="h-5 w-5 mr-3 text-gold-600" />
                <span>Upload Data</span>
             </button>
             <button onClick={onNewReportClick} className="flex items-center w-full px-4 py-2.5 text-sm font-medium rounded-lg text-slate-400 hover:bg-cod-gray-950/30 hover:text-gold-400 transition-colors">
                <FileText className="h-5 w-5 mr-3 text-gold-600" />
                <span>New Report</span>
             </button>
          </div>
        </div>

      </div>
      <div className="space-y-2">
         <button onClick={onSettingsClick} className="flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg text-slate-400 hover:bg-cod-gray-950/30 hover:text-gold-400 transition-colors">
            <Settings className="h-5 w-5 mr-3" />
            <span>Settings</span>
         </button>
         <button onClick={() => alert('Logout functionality not implemented in this prototype.')} className="flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg text-slate-400 hover:bg-cod-gray-950/30 hover:text-gold-400 transition-colors">
            <LogOut className="h-5 w-5 mr-3" />
            <span>Logout</span>
         </button>
      </div>
    </aside>
  );
};

export default Sidebar;
