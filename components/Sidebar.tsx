
import React from 'react';
import { 
  LayoutDashboard, 
  ListTree, 
  Sword, 
  MessageSquareHeart, 
  Settings,
  Target
} from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: View.DASHBOARD, icon: LayoutDashboard, label: 'Inicio' },
    { id: View.DESGLOSADOR, icon: ListTree, label: 'Desglosador' },
    { id: View.HABITS, icon: Sword, label: 'Misión Hábitos' },
    { id: View.REFRAMER, icon: MessageSquareHeart, label: 'Reencuadre' },
  ];

  return (
    <nav className="w-20 md:w-64 bg-slate-800/50 border-r border-slate-700/50 flex flex-col py-8">
      <div className="flex items-center justify-center md:justify-start px-6 mb-12">
        <Target className="w-8 h-8 text-cyan-400" />
        <span className="hidden md:block ml-3 text-xl font-bold tracking-tight text-white">FocusQuest</span>
      </div>

      <div className="flex-1 space-y-2 px-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full flex items-center justify-center md:justify-start p-3 rounded-xl transition-all duration-200 group ${
              activeView === item.id 
                ? 'bg-cyan-500/10 text-cyan-400' 
                : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
            }`}
          >
            <item.icon className={`w-6 h-6 ${activeView === item.id ? 'text-cyan-400' : ''}`} />
            <span className="hidden md:block ml-3 font-medium">{item.label}</span>
            {activeView === item.id && (
              <div className="hidden md:block ml-auto w-1.5 h-6 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
            )}
          </button>
        ))}
      </div>

      <div className="px-3 mt-auto">
        <button
          onClick={() => setActiveView(View.SETTINGS)}
          className="w-full flex items-center justify-center md:justify-start p-3 rounded-xl text-slate-400 hover:bg-slate-700/50 hover:text-white transition-all"
        >
          <Settings className="w-6 h-6" />
          <span className="hidden md:block ml-3 font-medium">Ajustes</span>
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
