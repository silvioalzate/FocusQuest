
import React from 'react';
import { Habit, UserStats } from '../types';
import { Sword, Flame, Heart, Zap, CheckCircle2, Droplets, Utensils } from 'lucide-react';

interface HabitRPGProps {
  habits: Habit[];
  setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
  addXP: (amount: number) => void;
  stats: UserStats;
}

const HabitRPG: React.FC<HabitRPGProps> = ({ habits, setHabits, addXP, stats }) => {
  const completeHabit = (id: string) => {
    const today = new Date().toISOString().split('T')[0];
    
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        if (h.lastCompleted === today) return h; // Already done today
        
        addXP(25);
        return {
          ...h,
          lastCompleted: today,
          streak: h.streak + 1
        };
      }
      return h;
    }));
  };

  const getIcon = (type: string, title: string) => {
    if (title.toLowerCase().includes('agua')) return <Droplets className="w-6 h-6 text-cyan-400" />;
    if (title.toLowerCase().includes('proteína')) return <Utensils className="w-6 h-6 text-orange-400" />;
    if (type === 'health') return <Heart className="w-6 h-6 text-rose-400" />;
    if (type === 'mental') return <Zap className="w-6 h-6 text-yellow-400" />;
    return <Sword className="w-6 h-6 text-slate-400" />;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-extrabold text-white flex items-center">
          Misión de Hábitos <Flame className="w-6 h-6 ml-3 text-orange-500 animate-pulse" />
        </h1>
        <p className="text-slate-400 text-lg">Los hábitos saludables alimentan tu capacidad de enfoque.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {habits.map(habit => {
          const isDone = habit.lastCompleted === new Date().toISOString().split('T')[0];
          
          return (
            <div 
              key={habit.id}
              className={`bg-slate-800/40 border-2 rounded-3xl p-6 transition-all duration-300 relative overflow-hidden group ${
                isDone ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-slate-700/50 hover:border-slate-500'
              }`}
            >
              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-2xl ${isDone ? 'bg-emerald-500/20' : 'bg-slate-700/50'}`}>
                    {getIcon(habit.type, habit.title)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{habit.title}</h3>
                    <p className="text-sm text-slate-500 flex items-center">
                      Racha: {habit.streak} días <Flame className="w-3.5 h-3.5 ml-1 text-orange-400" />
                    </p>
                  </div>
                </div>

                <button
                  disabled={isDone}
                  onClick={() => completeHabit(habit.id)}
                  className={`p-4 rounded-2xl transition-all ${
                    isDone 
                      ? 'bg-emerald-500/20 text-emerald-400 cursor-default' 
                      : 'bg-cyan-500 hover:bg-cyan-400 text-slate-900 shadow-lg'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Sword className="w-6 h-6" />}
                </button>
              </div>

              {/* Progress visual */}
              {!isDone && (
                <div className="mt-6 h-1 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full w-0 group-hover:w-full bg-cyan-500 transition-all duration-1000" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-br from-indigo-900/40 to-slate-800/60 p-8 rounded-3xl border border-indigo-500/20">
        <h4 className="text-indigo-300 font-bold mb-4 uppercase text-xs tracking-widest">Consejo de TCC para hoy</h4>
        <p className="text-slate-200 text-lg italic leading-relaxed">
          "La glucosa estable es combustible para el control ejecutivo. Prioriza tu proteína matutina para evitar el 'choque' de dopamina al mediodía."
        </p>
      </div>
    </div>
  );
};

export default HabitRPG;
