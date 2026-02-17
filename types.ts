
export enum View {
  DASHBOARD = 'dashboard',
  DESGLOSADOR = 'desglosador',
  HABITS = 'habits',
  REFRAMER = 'reframer',
  SETTINGS = 'settings'
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  subtasks: Subtask[];
  xpReward: number;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Habit {
  id: string;
  title: string;
  lastCompleted: string | null; // ISO Date
  streak: number;
  type: 'health' | 'productivity' | 'mental';
}

export interface UserStats {
  level: number;
  xp: number;
  xpToNextLevel: number;
  hp: number;
  maxHp: number;
  gold: number;
}

export interface ThoughtLog {
  id: string;
  date: string;
  frustration: string;
  reframed: string;
}
