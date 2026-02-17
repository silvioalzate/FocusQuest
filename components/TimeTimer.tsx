
import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, X } from 'lucide-react';

const TimeTimer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [seconds, setSeconds] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const initialSeconds = useRef(25 * 60);

  useEffect(() => {
    let interval: any = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      // Optional: Sound or Notification
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const setDuration = (mins: number) => {
    initialSeconds.current = mins * 60;
    setSeconds(mins * 60);
    setIsActive(false);
  };

  const progress = (seconds / initialSeconds.current) * 100;

  return (
    <div className="relative">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-purple-600 hover:bg-purple-500 text-white p-4 rounded-full shadow-xl transition-all hover:scale-110 active:scale-95 flex items-center space-x-2"
        >
          <Timer className="w-6 h-6" />
          {isActive && <span className="font-bold text-sm">{formatTime(seconds)}</span>}
        </button>
      ) : (
        <div className="bg-slate-800 border-2 border-slate-700 p-6 rounded-[2.5rem] shadow-2xl w-64 animate-in zoom-in-90 fade-in duration-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-300">Pomodoro Visual</h3>
            <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-40 h-40 mx-auto mb-8">
            {/* Visual Time Block (Clock-style) */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                className="stroke-slate-700 fill-none"
                strokeWidth="12"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                className="stroke-purple-500 fill-none transition-all duration-1000 ease-linear"
                strokeWidth="12"
                strokeDasharray={440}
                strokeDashoffset={440 - (440 * progress) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-white">{formatTime(seconds)}</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Restante</span>
            </div>
          </div>

          <div className="flex justify-around mb-6">
            {[5, 15, 25].map(m => (
              <button 
                key={m}
                onClick={() => setDuration(m)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  initialSeconds.current === m * 60 ? 'bg-purple-500 text-white' : 'bg-slate-700 text-slate-400'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>

          <div className="flex space-x-3">
            <button 
              onClick={() => setIsActive(!isActive)}
              className={`flex-1 py-3 rounded-2xl flex items-center justify-center font-bold text-slate-900 transition-all ${
                isActive ? 'bg-amber-400 hover:bg-amber-300' : 'bg-emerald-400 hover:bg-emerald-300'
              }`}
            >
              {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => { setSeconds(initialSeconds.current); setIsActive(false); }}
              className="px-4 py-3 bg-slate-700 text-slate-300 rounded-2xl hover:text-white transition-all"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeTimer;
