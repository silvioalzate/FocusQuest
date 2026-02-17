
import React from 'react';
import { Task, UserStats } from '../types';
import { CheckCircle2, Circle, ListTodo, Plus } from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  addXP: (amount: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, tasks, setTasks, addXP }) => {
  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const newSubtasks = task.subtasks.map(st => 
          st.id === subtaskId ? { ...st, completed: !st.completed } : st
        );
        const allCompleted = newSubtasks.every(st => st.completed);
        
        // If just completed, give reward
        if (allCompleted && !task.completed) {
          addXP(task.xpReward);
        }

        return { ...task, subtasks: newSubtasks, completed: allCompleted };
      }
      return task;
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-extrabold text-white">Hola, Guerrero.</h1>
        <p className="text-slate-400 text-lg">Tienes {tasks.filter(t => !t.completed).length} misiones activas hoy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.length === 0 ? (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-3xl">
            <ListTodo className="w-12 h-12 mb-4 opacity-20" />
            <p className="text-xl">Sin misiones pendientes.</p>
            <p className="text-sm">Usa el "Desglosador" para empezar.</p>
          </div>
        ) : (
          tasks.map(task => (
            <div 
              key={task.id}
              className={`bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6 transition-all duration-300 hover:border-cyan-500/30 ${
                task.completed ? 'opacity-50 grayscale' : 'hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-white line-clamp-1">{task.title}</h3>
                <span className="text-xs font-bold px-2 py-1 bg-cyan-500/10 text-cyan-400 rounded-lg">
                  +{task.xpReward} XP
                </span>
              </div>
              
              <div className="space-y-3">
                {task.subtasks.map(st => (
                  <button 
                    key={st.id}
                    onClick={() => toggleSubtask(task.id, st.id)}
                    className="w-full flex items-center text-left group"
                  >
                    {st.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-600 group-hover:text-cyan-400 shrink-0" />
                    )}
                    <span className={`ml-3 text-sm transition-all ${st.completed ? 'text-slate-500 line-through' : 'text-slate-300'}`}>
                      {st.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
