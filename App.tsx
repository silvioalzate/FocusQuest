
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ListTree, 
  Sword, 
  MessageSquareHeart, 
  Settings, 
  Zap,
  Coffee,
  Heart,
  Timer
} from 'lucide-react';
import { View, UserStats, Task, Habit, ThoughtLog } from './types';
import Dashboard from './components/Dashboard';
import Desglosador from './components/Desglosador';
import HabitRPG from './components/HabitRPG';
import Reframer from './components/Reframer';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import QuickDopamine from './components/QuickDopamine';
import TimeTimer from './components/TimeTimer';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.DASHBOARD);
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('fq_stats');
    return saved ? JSON.parse(saved) : {
      level: 1,
      xp: 0,
      xpToNextLevel: 100,
      hp: 100,
      maxHp: 100,
      gold: 0
    };
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('fq_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('fq_habits');
    return saved ? JSON.parse(saved) : [
      { id: '1', title: 'Beber Agua', type: 'health', lastCompleted: null, streak: 0 },
      { id: '2', title: 'Proteína al Desayuno', type: 'health', lastCompleted: null, streak: 0 },
      { id: '3', title: '5 min de Meditación', type: 'mental', lastCompleted: null, streak: 0 }
    ];
  });

  useEffect(() => {
    localStorage.setItem('fq_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('fq_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('fq_habits', JSON.stringify(habits));
  }, [habits]);

  const addXP = (amount: number) => {
    setStats(prev => {
      let newXP = prev.xp + amount;
      let newLevel = prev.level;
      let newXPTarget = prev.xpToNextLevel;

      if (newXP >= newXPTarget) {
        newLevel += 1;
        newXP -= newXPTarget;
        newXPTarget = Math.floor(newXPTarget * 1.5);
      }

      return { ...prev, xp: newXP, level: newLevel, xpToNextLevel: newXPTarget };
    });
  };

  const deductHP = (amount: number) => {
    setStats(prev => ({
      ...prev,
      hp: Math.max(0, prev.hp - amount)
    }));
  };

  const renderContent = () => {
    switch (activeView) {
      case View.DASHBOARD:
        return <Dashboard stats={stats} tasks={tasks} setTasks={setTasks} addXP={addXP} />;
      case View.DESGLOSADOR:
        return <Desglosador tasks={tasks} setTasks={setTasks} />;
      case View.HABITS:
        return <HabitRPG habits={habits} setHabits={setHabits} addXP={addXP} stats={stats} />;
      case View.REFRAMER:
        return <Reframer />;
      default:
        return <Dashboard stats={stats} tasks={tasks} setTasks={setTasks} addXP={addXP} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 overflow-hidden">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header stats={stats} />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scrollbar-hide">
          {renderContent()}
        </div>

        <div className="fixed bottom-6 right-6 flex flex-col items-end space-y-4">
          <TimeTimer />
          <QuickDopamine />
        </div>
      </main>
    </div>
  );
};

export default App;
