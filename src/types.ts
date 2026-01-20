export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  date: string; // ISO date string
  type: 'regular' | 'holiday' | 'important';
  completed: boolean;
  priority?: 'low' | 'medium' | 'high';
  category?: string;
  tags?: string[];
  dueTime?: string; // HH:mm format
  reminder?: number; // minutes before
  recurring?: {
    frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
    endDate?: string;
  };
  subtasks?: Subtask[]; // NEW: Subtasks support
  createdAt: string;
  completedAt?: string;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  tasks: Task[];
}

export type Theme = 'light' | 'dark';

export type ViewMode = 'monthGrid' | 'month' | 'week' | 'agenda';

export interface AppSettings {
  isLocked: boolean;
  passwordHash?: string;
  autoLockMinutes: number;
  notificationsEnabled: boolean;
  categories: string[];
  defaultView: ViewMode;
}

export interface FilterOptions {
  searchQuery: string;
  categories: string[];
  types: Task['type'][];
  priorities: Task['priority'][];
  status: 'all' | 'completed' | 'incomplete';
  dateRange?: {
    start: Date;
    end: Date;
  };
}
