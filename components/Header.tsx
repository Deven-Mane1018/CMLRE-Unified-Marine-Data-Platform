import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, ChevronDown, Settings, LogOut, FileText } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  onSettingsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSettingsClick }) => {
  const [isNotificationOpen, setNotificationOpen] = useState(false);
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);
  
  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setNotificationOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="flex-shrink-0 bg-cod-gray-900/50 backdrop-blur-sm border-b border-gold-600/20 shadow-lg z-30">
      <div className="flex items-center justify-between h-20 px-6">
        <div className="flex items-center space-x-4">
            <Logo className="h-12 w-12"/>
            <div>
                 <h1 className="text-xl font-bold text-gold-400 tracking-wider">CMLRE UNIFIED DATA PLATFORM</h1>
                 <p className="text-xs text-slate-400 font-light">Ministry of Earth Sciences</p>
            </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gold-400/60" />
            <input
              type="text"
              placeholder="Search datasets, reports, models..."
              className="w-56 md:w-96 bg-cod-gray-950/50 border border-gold-600/20 rounded-full py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all duration-300"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div ref={notificationRef} className="relative">
              <button onClick={() => setNotificationOpen(!isNotificationOpen)} className="relative text-gold-400/80 hover:text-gold-400 transition-colors">
                <Bell className="h-6 w-6"/>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-gold-500"></span>
                </span>
              </button>
              {isNotificationOpen && (
                <div className="absolute top-12 right-0 w-80 bg-cod-gray-900 border border-gold-600/20 rounded-lg shadow-2xl p-4 animate-fade-in-down">
                  <h4 className="font-bold text-gold-400 mb-2">Notifications</h4>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start"><FileText className="h-4 w-4 text-blue-400 mt-0.5 mr-3 flex-shrink-0"/><span>New report on 'Tuna Migration Patterns' is available.</span></li>
                    <li className="flex items-start"><FileText className="h-4 w-4 text-green-400 mt-0.5 mr-3 flex-shrink-0"/><span>eDNA analysis for sample #AR734 is complete.</span></li>
                  </ul>
                </div>
              )}
            </div>

            <div ref={userMenuRef} className="relative">
              <div onClick={() => setUserMenuOpen(!isUserMenuOpen)} className="flex items-center space-x-3 cursor-pointer">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center font-bold text-cod-gray-950 text-lg">
                  U
                </div>
                <div className="hidden md:block">
                  <p className="font-semibold text-sm text-gold-400">User</p>
                  <p className="text-xs text-slate-400">Data Scientist</p>
                </div>
                <ChevronDown className={`h-5 w-5 text-gold-400/60 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`}/>
              </div>
              {isUserMenuOpen && (
                 <div className="absolute top-14 right-0 w-48 bg-cod-gray-900 border border-gold-600/20 rounded-lg shadow-2xl p-2 animate-fade-in-down">
                    <button onClick={() => { onSettingsClick(); setUserMenuOpen(false); }} className="w-full flex items-center px-3 py-2 text-sm rounded-md text-slate-300 hover:bg-cod-gray-950/50 hover:text-gold-400"><Settings className="h-4 w-4 mr-2"/>Settings</button>
                    <button onClick={() => alert('Logout functionality not implemented.')} className="w-full flex items-center px-3 py-2 text-sm rounded-md text-slate-300 hover:bg-cod-gray-950/50 hover:text-gold-400"><LogOut className="h-4 w-4 mr-2"/>Logout</button>
                 </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
