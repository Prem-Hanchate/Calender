import { Task, FilterOptions } from '../types';

export const filterTasks = (tasks: Task[], filters: FilterOptions): Task[] => {
  return tasks.filter(task => {
    // Search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesTitle = task.title.toLowerCase().includes(query);
      const matchesDescription = task.description?.toLowerCase().includes(query);
      if (!matchesTitle && !matchesDescription) return false;
    }

    // Categories
    if (filters.categories.length > 0 && task.category) {
      if (!filters.categories.includes(task.category)) return false;
    }

    // Types
    if (filters.types.length > 0) {
      if (!filters.types.includes(task.type)) return false;
    }

    // Priorities
    if (filters.priorities.length > 0 && task.priority) {
      if (!filters.priorities.includes(task.priority)) return false;
    }

    // Status
    if (filters.status !== 'all') {
      if (filters.status === 'completed' && !task.completed) return false;
      if (filters.status === 'incomplete' && task.completed) return false;
    }

    // Date range
    if (filters.dateRange) {
      const taskDate = new Date(task.date);
      if (taskDate < filters.dateRange.start || taskDate > filters.dateRange.end) {
        return false;
      }
    }

    return true;
  });
};

export const sortTasks = (tasks: Task[], sortBy: 'date' | 'priority' | 'title'): Task[] => {
  return [...tasks].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'priority': {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        const aPriority = a.priority ? priorityOrder[a.priority] : 3;
        const bPriority = b.priority ? priorityOrder[b.priority] : 3;
        return aPriority - bPriority;
      }
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });
};

export const exportTasks = (tasks: Task[], format: 'json' | 'csv'): string => {
  if (format === 'json') {
    return JSON.stringify(tasks, null, 2);
  }

  // CSV format
  const headers = ['Title', 'Description', 'Date', 'Type', 'Priority', 'Category', 'Completed'];
  const rows = tasks.map(task => [
    task.title,
    task.description || '',
    task.date,
    task.type,
    task.priority || '',
    task.category || '',
    task.completed ? 'Yes' : 'No',
  ]);

  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');

  return csv;
};

export const downloadFile = (content: string, filename: string, mimeType: string): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
