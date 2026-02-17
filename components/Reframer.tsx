
import React, { useState } from 'react';
import { MessageSquareHeart, Send, Loader2, Sparkles, History } from 'lucide-react';
import { reframeThought } from '../services/geminiService';
import { ThoughtLog } from '../types';

const Reframer: React.FC = () => {
  const [frustration, setFrustration] = useState('');
  const [isReframing, setIsReframing] = useState(false);
  const [history, setHistory] = useState<ThoughtLog[]>(() => {
    const saved = localStorage.getItem('fq_thoughts');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentReframe, setCurrentReframe] = useState<string | null>(null);

  const handleReframe = async () => {
    if (!frustration.trim()) return;
    setIsReframing(true);
    const reframed = await reframeThought(frustration);
    
    const newEntry: ThoughtLog = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      frustration,
      reframed
    };

    setHistory(prev => {
      const updated = [newEntry, ...prev].slice(0, 10);
      localStorage.setItem('fq_thoughts', JSON.stringify(updated));
      return updated;
    });

    setCurrentReframe(reframed);
    setIsReframing(false);
    setFrustration('');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center p-3 bg-pink-500/10 rounded-2xl mb-2">
          <MessageSquareHeart className="w-8 h-8 text-pink-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-white">Reencuadre Positivo</h1>
        <p className="text-slate-400 text-lg">Libera tu frustración y busquemos una perspectiva más amable.</p>
      </div>

      <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-8 space-y-6">
        <textarea
          value={frustration}
          onChange={(e) => setFrustration(e.target.value)}
          placeholder="Escribe aquí lo que te frustra o te hace sentir mal hoy..."
          className="w-full h-32 bg-slate-900 border border-slate-700 rounded-2xl p-6 text-slate-200 outline-none focus:border-pink-500/50 transition-all resize-none placeholder:text-slate-600"
        />
        
        <button
          onClick={handleReframe}
          disabled={isReframing || !frustration.trim()}
          className="w-full py-4 bg-pink-600 hover:bg-pink-500 disabled:bg-slate-700 text-white font-bold rounded-2xl transition-all flex items-center justify-center shadow-lg"
        >
          {isReframing ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6 mr-2" />}
          Transformar Pensamiento
        </button>
      </div>

      {currentReframe && (
        <div className="bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/30 rounded-3xl p-8 animate-in zoom-in-95 duration-300">
          <p className="text-pink-300 text-xs font-bold uppercase tracking-widest mb-4">La IA de FocusQuest dice:</p>
          <p className="text-slate-200 text-xl italic leading-relaxed">
            "{currentReframe}"
          </p>
        </div>
      )}

      {history.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center text-slate-400 mb-2">
            <History className="w-4 h-4 mr-2" />
            <h4 className="text-sm font-bold uppercase tracking-wider">Historial Reciente</h4>
          </div>
          <div className="space-y-3">
            {history.map(entry => (
              <div key={entry.id} className="bg-slate-800/20 border border-slate-700/30 rounded-2xl p-5">
                <p className="text-xs text-slate-500 mb-2">{entry.date}</p>
                <p className="text-sm text-slate-400 line-clamp-1 italic mb-1">"{entry.frustration}"</p>
                <p className="text-sm text-slate-200">{entry.reframed}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Reframer;
