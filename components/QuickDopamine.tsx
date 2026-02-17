
import React, { useState } from 'react';
import { Zap, X, Sparkles, Wind, Coffee, Dumbbell, BookOpen } from 'lucide-react';

const SUGGESTIONS = [
  { text: "Bebe un vaso de agua fresca.", icon: <Coffee className="w-6 h-6" /> },
  { text: "Haz 3 respiraciones profundas.", icon: <Wind className="w-6 h-6" /> },
  { text: "Estira tus brazos hacia el techo.", icon: <Dumbbell className="w-6 h-6" /> },
  { text: "Mira por la ventana 30 segundos.", icon: <BookOpen className="w-6 h-6" /> },
  { text: "Lávate la cara con agua fría.", icon: <Sparkles className="w-6 h-6" /> },
  { text: "Escribe 1 cosa por la que estés agradecido.", icon: <Sparkles className="w-6 h-6" /> }
];

const QuickDopamine: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [current, setCurrent] = useState(SUGGESTIONS[0]);

  const roll = () => {
    const next = SUGGESTIONS[Math.floor(Math.random() * SUGGESTIONS.length)];
    setCurrent(next);
  };

  return (
    <div className="relative">
      {!isOpen ? (
        <button 
          onClick={() => { roll(); setIsOpen(true); }}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 p-4 rounded-full shadow-xl transition-all hover:scale-110 active:scale-95 flex items-center space-x-2 font-bold"
        >
          <Zap className="w-6 h-6" />
          <span className="hidden md:inline">Dopamina Rápida</span>
        </button>
      ) : (
        <div className="bg-slate-800 border-2 border-cyan-500/50 p-6 rounded-[2.5rem] shadow-2xl w-64 animate-in zoom-in-90 fade-in duration-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-cyan-400 flex items-center uppercase text-xs tracking-widest">
              Reset Mental <Sparkles className="w-3 h-3 ml-2" />
            </h3>
            <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-400">
              {current.icon}
            </div>
            <p className="text-white text-lg font-medium leading-snug">
              {current.text}
            </p>
            <p className="text-[10px] text-slate-500 uppercase font-bold">Solo toma 2 minutos.</p>
          </div>

          <button 
            onClick={roll}
            className="mt-8 w-full py-4 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold rounded-2xl transition-all"
          >
            Otra Sugerencia
          </button>
        </div>
      )}
    </div>
  );
};

export default QuickDopamine;
