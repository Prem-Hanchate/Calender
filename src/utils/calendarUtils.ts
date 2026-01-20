import { Task } from '../types';

const STORAGE_KEY = 'calendar_tasks';

export const loadTasks = (): Task[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      console.log('No tasks found in localStorage');
      return [];
    }
    const parsed = JSON.parse(stored);
    console.log('Successfully loaded tasks from localStorage:', parsed.length, 'tasks');
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error loading tasks from localStorage:', error);
    return [];
  }
};

export const saveTasks = (tasks: Task[]): void => {
  try {
    const json = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, json);
    console.log('Successfully saved tasks to localStorage:', tasks.length, 'tasks');
    
    // Verify save was successful
    const verify = localStorage.getItem(STORAGE_KEY);
    if (!verify || verify !== json) {
      console.error('Task save verification failed!');
    }
  } catch (error) {
    console.error('Error saving tasks to localStorage:', error);
    // Check if it's a quota exceeded error
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      alert('Storage quota exceeded! Please remove some tasks or clear browser data.');
    }
  }
};

export const getTasksForDate = (tasks: Task[], date: Date): Task[] => {
  const dateStr = date.toISOString().split('T')[0];
  return tasks.filter(task => task.date === dateStr);
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

export const getDaysInMonth = (year: number, month: number): Date[] => {
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  
  const days: Date[] = [];
  
  // Add only current month's days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(year, month, i));
  }
  
  return days;
};

export const getCalendarDaysWithOffset = (year: number, month: number): (Date | null)[] => {
  const firstDay = new Date(year, month, 1);
  // Get day of week (0 = Sunday, 1 = Monday, etc.)
  // Adjust so Monday = 0, Sunday = 6
  let firstDayOfWeek = firstDay.getDay() - 1;
  if (firstDayOfWeek === -1) firstDayOfWeek = 6; // Sunday becomes 6
  
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  
  const days: (Date | null)[] = [];
  
  // Add empty cells for days before the month starts
  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null);
  }
  
  // Add current month's days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(year, month, i));
  }
  
  return days;
};
