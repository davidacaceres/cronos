import React from 'react';
import { AppView } from '../types';
import { LayoutDashboard, History, PieChart, Clock } from 'lucide-react';

interface NavBarProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

const NavBar: React.FC<NavBarProps> = ({ currentView, onChangeView }) => {
  const navItems = [
    { id: AppView.DASHBOARD, label: 'Panel', icon: LayoutDashboard },
    { id: AppView.HISTORY, label: 'Historial', icon: History },
    { id: AppView.ANALYTICS, label: 'Análisis', icon: PieChart },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 shadow-lg md:relative md:w-64 md:h-screen md:border-r md:border-t-0 flex flex-row md:flex-col justify-between z-50">
      <div>
        <div className="hidden md:flex items-center gap-2 p-6 border-b border-slate-100">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-800">Cronos</span>
        </div>

        <nav className="flex md:flex-col justify-around md:justify-start w-full p-2 md:p-4 gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeView(item.id)}
                className={`flex flex-col md:flex-row items-center md:gap-3 p-2 md:px-4 md:py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 font-medium'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
              >
                <Icon className={`w-6 h-6 md:w-5 md:h-5 ${isActive ? 'stroke-[2.5px]' : ''}`} />
                <span className="text-xs md:text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="hidden md:block p-4 border-t border-slate-100">
        <div className="bg-slate-900 rounded-xl p-4 text-white">
          <p className="text-xs text-slate-400 mb-1">Plan Pro</p>
          <p className="text-sm font-medium">Espacio de Trabajo</p>
        </div>
      </div>
    </div>
  );
};

export default NavBar;