
import React, { useState } from 'react';
import { Sparkles, Loader2, Send, ListTree, Check } from 'lucide-react';
import { breakdownTask } from '../services/geminiService';
import { Task } from '../types';

interface DesglosadorProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

const Desglosador: React.FC<DesglosadorProps> = ({ tasks, setTasks }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<{title: string}[] | null>(null);

  const handleBreakdown = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    const result = await breakdownTask(input);
    setSuggestion(result);
    setIsLoading(false);
  };

  const addAsMission = () => {
    if (!suggestion) return;
    const newTask: Task = {
      id: Date.now().toString(),
      title: input,
      completed: false,
      xpReward: suggestion.length * 15,
      subtasks: suggestion.map((s, idx) => ({
        id: `st-${Date.now()}-${idx}`,
        title: s.title,
        completed: false
      }))
    };
    setTasks(prev => [newTask, ...prev]);
    setSuggestion(null);
    setInput('');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center p-3 bg-purple-500/10 rounded-2xl mb-2">
          <ListTree className="w-8 h-8 text-purple-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-white">El Desglosador</h1>
        <p className="text-slate-400 text-lg">Convierte una tarea abrumadora en pasos ridiculamente pequeños.</p>
      </div>

      <div className="relative group">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="¿Qué necesitas hacer? (ej. Limpiar mi cuarto)"
          className="w-full bg-slate-800 border-2 border-slate-700 focus:border-cyan-500 rounded-3xl py-6 px-8 text-xl text-white outline-none transition-all placeholder:text-slate-600 neon-glow"
          onKeyDown={(e) => e.key === 'Enter' && handleBreakdown()}
        />
        <button 
          onClick={handleBreakdown}
          disabled={isLoading || !input.trim()}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 disabled:bg-slate-700 text-slate-900 rounded-2xl transition-all shadow-lg"
        >
          {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
        </button>
      </div>

      {suggestion && (
        <div className="bg-slate-800/60 border border-slate-700 rounded-3xl p-8 space-y-6 animate-in zoom-in-95 duration-300">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Plan Maestro</h3>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-sm font-medium">
              IA Sugerida
            </span>
          </div>

          <div className="space-y-4">
            {suggestion.map((step, idx) => (
              <div key={idx} className="flex items-start">
                <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-400 mt-0.5 shrink-0">
                  {idx + 1}
                </div>
                <p className="ml-4 text-slate-200 text-lg leading-relaxed">{step.title}</p>
              </div>
            ))}
          </div>

          <button 
            onClick={addAsMission}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-bold text-lg rounded-2xl shadow-xl transition-all flex items-center justify-center"
          >
            <Check className="w-5 h-5 mr-2" />
            Aceptar Misión
          </button>
        </div>
      )}

      {!suggestion && !isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {['Organizar el escritorio', 'Hacer la compra semanal', 'Empezar el proyecto de trabajo'].map((ex) => (
            <button 
              key={ex}
              onClick={() => {
                setInput(ex);
                // Trigger focus or just wait for user
              }}
              className="p-4 bg-slate-800/30 border border-slate-700/50 rounded-2xl text-left hover:border-slate-500 transition-all text-slate-400 text-sm italic"
            >
              Ejemplo: "{ex}"
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Desglosador;
