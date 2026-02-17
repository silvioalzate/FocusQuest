
import React from 'react';
import { UserStats } from '../types';
import { Shield, Sparkles, Coins } from 'lucide-react';

interface HeaderProps {
  stats: UserStats;
}

const Header: React.FC<HeaderProps> = ({ stats }) => {
  const hpPercent = (stats.hp / stats.maxHp) * 100;
  const xpPercent = (stats.xp / stats.xpToNextLevel) * 100;

  return (
    <header className="h-20 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 flex items-center justify-between px-6 md:px-12 sticky top-0 z-10">
      <div className="flex items-center space-x-4 md:space-x-8">
        {/* Avatar Circle */}
        <div className="relative group">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-0.5 animate-pulse">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
              <span className="text-xl font-bold text-white">L{stats.level}</span>
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 bg-yellow-500 rounded-full p-1 border-2 border-slate-900">
            <Sparkles className="w-2.5 h-2.5 text-slate-900" />
          </div>
        </div>

        {/* Stats Bars Container */}
        <div className="flex flex-col space-y-1.5 w-32 md:w-64">
          {/* HP Bar */}
          <div className="flex items-center space-x-2">
            <Shield className="w-3.5 h-3.5 text-red-400" />
            <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-red-500 to-rose-400 transition-all duration-500 ease-out"
                style={{ width: `${hpPercent}%` }}
              />
            </div>
          </div>
          {/* XP Bar */}
          <div className="flex items-center space-x-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-500 ease-out"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700/50">
          <Coins className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-bold text-slate-100">{stats.gold}</span>
        </div>
        
        <div className="hidden sm:block text-right">
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Héroe del Enfoque</p>
          <p className="text-sm font-bold text-white">Nivel {stats.level}</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
