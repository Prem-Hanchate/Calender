import { useState, useEffect } from 'react';
import { Moon, Sun, Download, Upload, Lock, Unlock, Timer, Settings } from 'lucide-react';
import { DndContext, DragEndEvent, closestCenter } from '@dnd-kit/core';
import { Theme, Task, FilterOptions, ViewMode } from './types';
import { loadTasks, saveTasks } from './utils/calendarUtils';
import { filterTasks, exportTasks, downloadFile } from './utils/filterUtils';
import { requestNotificationPermission } from './utils/notificationUtils';
import { loadSecuritySettings, saveSecuritySettings, hashPassword, shouldAutoLock, updateLastActivity } from './utils/securityUtils';
import { initializeFestivalsInTasks } from './utils/indianFestivals';
import { setupKeyboardShortcuts, KeyboardShortcut } from './utils/keyboardShortcuts';
import Calendar from './components/Calendar';
import TaskModal from './components/TaskModal';
import FloatingOrbs from './components/FloatingOrbs';
import SearchBar from './components/SearchBar';
import SecurityLock from './components/SecurityLock';
import PomodoroTimer from './components/PomodoroTimer';
import ViewSelector from './components/ViewSelector';
import TaskList from './components/TaskList';
import MonthGrid from './components/MonthGrid';
import WeekView from './components/WeekView';
import KeyboardShortcutsModal from './components/KeyboardShortcutsModal';
import './index.css';

function App() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [categories, setCategories] = useState<string[]>(['Work', 'Personal', 'Health', 'Shopping', 'Festival', 'National']);
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: '',
    categories: [],
    types: [],
    priorities: [],
    status: 'all',
  });
  const [showPomodoro, setShowPomodoro] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [securitySettings, setSecuritySettings] = useState(loadSecuritySettings());
  const [viewMode, setViewMode] = useState<ViewMode>('monthGrid');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);

  // Define keyboard shortcuts
  const keyboardShortcuts: KeyboardShortcut[] = [
    {
      key: 'n',
      ctrl: true,
      action: () => {
        setSelectedDate(new Date());
        setEditingTask(null);
        setIsModalOpen(true);
      },
      description: 'Create new task for today',
    },
    {
      key: 't',
      ctrl: true,
      action: () => handleTodayClick(),
      description: 'Go to today',
    },
    {
      key: 'k',
      ctrl: true,
      action: () => setShowPomodoro(true),
      description: 'Open Pomodoro timer',
    },
    {
      key: 'l',
      ctrl: true,
      action: () => handleToggleLock(),
      description: 'Lock/Unlock calendar',
    },
    {
      key: 'd',
      ctrl: true,
      action: () => toggleTheme(),
      description: 'Toggle dark/light theme',
    },
    {
      key: 'e',
      ctrl: true,
      action: () => handleExport(),
      description: 'Export tasks',
    },
    {
      key: '?',
      action: () => setShowKeyboardShortcuts(true),
      description: 'Show keyboard shortcuts',
    },
  ];

  useEffect(() => {
    const savedTasks = loadTasks();
    console.log('Loading tasks from localStorage:', savedTasks.length, 'tasks found');
    
    // Initialize with Indian festivals if not already present
    const tasksWithFestivals = initializeFestivalsInTasks(savedTasks);
    console.log('Tasks after adding festivals:', tasksWithFestivals.length, 'tasks total');
    
    setTasks(tasksWithFestivals);
    // Score only for completed non-holiday tasks
    const completedNonHolidayTasks = tasksWithFestivals.filter((t: Task) => t.completed && t.type !== 'holiday').length;
    setTotalScore(completedNonHolidayTasks * 15);
    requestNotificationPermission();

    // Check for auto-lock
    if (shouldAutoLock()) {
      setIsLocked(true);
    }

    // Setup keyboard shortcuts
    const cleanupShortcuts = setupKeyboardShortcuts(keyboardShortcuts);

    // Activity tracker
    const activityEvents = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    const handleActivity = () => updateLastActivity();
    activityEvents.forEach(event => window.addEventListener(event, handleActivity));

    // Save tasks before page unload
    const handleBeforeUnload = () => {
      console.log('Page unloading, ensuring tasks are saved:', tasks.length);
      saveTasks(tasks);
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      cleanupShortcuts();
      activityEvents.forEach(event => window.removeEventListener(event, handleActivity));
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    if (tasks.length > 0 || localStorage.getItem('calendar_tasks')) {
      console.log('Saving tasks to localStorage:', tasks.length, 'tasks');
      saveTasks(tasks);
    }
    // Score only for completed non-holiday tasks (15 points each)
    const completedNonHolidayTasks = tasks.filter((t: Task) => t.completed && t.type !== 'holiday').length;
    setTotalScore(completedNonHolidayTasks * 15);
  }, [tasks]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev: Theme) => prev === 'dark' ? 'light' : 'dark');
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleAddTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
    };
    setTasks([...tasks, newTask]);
    setIsModalOpen(false);
  };

  const handleEditTask = (task: Task) => {
    setTasks(tasks.map((t: Task) => t.id === task.id ? task : t));
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter((t: Task) => t.id !== taskId));
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleTaskClick = (task: Task) => {
    setEditingTask(task);
    setSelectedDate(new Date(task.date));
    setIsModalOpen(true);
  };

  const handleToggleComplete = (taskId: string) => {
    setTasks(tasks.map((t: Task) => 
      t.id === taskId ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : undefined } : t
    ));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const taskId = active.id as string;
      const newDate = over.id as string;
      setTasks(tasks.map((t: Task) => 
        t.id === taskId ? { ...t, date: newDate } : t
      ));
    }
  };

  const handleAddCategory = (category: string) => {
    if (!categories.includes(category)) {
      setCategories([...categories, category]);
    }
  };

  const handleExport = () => {
    const json = exportTasks(tasks, 'json');
    downloadFile(json, `calendar-tasks-${new Date().toISOString().split('T')[0]}.json`, 'application/json');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target?.result as string);
          setTasks([...tasks, ...imported]);
        } catch (error) {
          alert('Error importing file');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSetPassword = () => {
    const password = prompt('Enter new password:');
    if (password) {
      const hashed = hashPassword(password);
      const newSettings = { ...securitySettings, passwordHash: hashed };
      setSecuritySettings(newSettings);
      saveSecuritySettings(newSettings);
      alert('Password set successfully!');
    }
  };

  const handleToggleLock = () => {
    if (securitySettings.passwordHash) {
      setIsLocked(!isLocked);
    } else {
      alert('Please set a password first in settings');
    }
  };

  const filteredTasks = filterTasks(tasks, filters);
  const pendingTasks = filteredTasks.filter(t => !t.completed);
  const completedTasks = filteredTasks.filter(t => t.completed);

  const handleTodayClick = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedMonth(today.getMonth());
    setSelectedYear(today.getFullYear());
    setViewMode('month');
  };

  const handleMonthClick = (month: number) => {
    setSelectedMonth(month);
    setCurrentDate(new Date(selectedYear, month, 1));
    setViewMode('month');
  };

  const handleBackToGrid = () => {
    setViewMode('monthGrid');
    setSelectedMonth(null);
  };

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
    setCurrentDate(new Date(year, currentDate.getMonth(), 1));
  };

  if (isLocked && securitySettings.passwordHash) {
    return (
      <SecurityLock
        theme={theme}
        passwordHash={securitySettings.passwordHash}
        onUnlock={() => setIsLocked(false)}
      />
    );
  }

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className={`min-h-screen transition-all duration-500 ${
        theme === 'dark' 
          ? 'bg-gradient-to-br from-dark-bg via-gray-900 to-dark-bg' 
          : 'bg-gradient-to-br from-light-bg via-blue-50 to-light-bg'
      }`}>
        <FloatingOrbs />
        
        <div className="container mx-auto px-4 py-8 relative z-10">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex-1 text-center">
              <h1 className={`text-6xl font-bold mb-2 ${
                theme === 'dark' ? 'text-accent-teal' : 'text-teal-600'
              } tracking-wider`}
              style={{
                textShadow: theme === 'dark' 
                  ? '0 0 30px rgba(20, 184, 166, 0.6), 0 0 60px rgba(20, 184, 166, 0.4)' 
                  : '0 0 20px rgba(13, 148, 136, 0.3)'
              }}>
                CALENDAR
              </h1>
              
              {/* Year Selector */}
              <div className="flex items-center justify-center gap-3 mt-4">
                <span className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Year:
                </span>
                <select
                  value={selectedYear}
                  onChange={(e) => handleYearChange(Number(e.target.value))}
                  className={`px-4 py-2 rounded-lg font-semibold text-lg transition-all ${
                    theme === 'dark'
                      ? 'bg-dark-card border border-accent-teal/30 text-accent-teal hover:bg-dark-cardHover'
                      : 'bg-white border border-teal-300 text-teal-600 hover:bg-teal-50'
                  } focus:outline-none focus:ring-2 focus:ring-accent-teal cursor-pointer`}
                >
                  {Array.from({ length: 11 }, (_, i) => selectedYear - 5 + i).map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="flex items-center gap-4 absolute right-4">
              {/* Score Display */}
              <div className={`px-6 py-3 rounded-lg ${
                theme === 'dark' 
                  ? 'bg-dark-card border border-accent-teal/30' 
                  : 'bg-white border border-teal-200'
              } shadow-glow-teal`}>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Total Score</div>
                <div className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-accent-teal' : 'text-teal-600'
                }`}>
                  {totalScore}
                </div>
                <div className="text-xs text-gray-500">
                  {completedTasks.filter(t => t.type !== 'holiday').length} Tasks × 15 pts
                </div>
              </div>
              
              {/* Toolbar */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPomodoro(!showPomodoro)}
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-dark-card hover:bg-accent-teal/20 text-accent-teal'
                      : 'bg-white hover:bg-teal-100 text-teal-600'
                  }`}
                  title="Pomodoro Timer"
                >
                  <Timer size={20} />
                </button>

                <button
                  onClick={handleExport}
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-dark-card hover:bg-accent-teal/20 text-accent-teal'
                      : 'bg-white hover:bg-teal-100 text-teal-600'
                  }`}
                  title="Export Tasks"
                >
                  <Download size={20} />
                </button>

                <label className={`p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-dark-card hover:bg-accent-teal/20 text-accent-teal'
                    : 'bg-white hover:bg-teal-100 text-teal-600'
                }`} title="Import Tasks">
                  <Upload size={20} />
                  <input type="file" accept=".json" onChange={handleImport} className="hidden" />
                </label>

                {securitySettings.passwordHash && (
                  <button
                    onClick={handleToggleLock}
                    className={`p-3 rounded-xl transition-all duration-300 ${
                      theme === 'dark'
                        ? 'bg-dark-card hover:bg-accent-teal/20 text-accent-teal'
                        : 'bg-white hover:bg-teal-100 text-teal-600'
                    }`}
                    title={isLocked ? 'Unlock' : 'Lock Calendar'}
                  >
                    {isLocked ? <Lock size={20} /> : <Unlock size={20} />}
                  </button>
                )}

                <button
                  onClick={handleSetPassword}
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-dark-card hover:bg-accent-teal/20 text-accent-teal'
                      : 'bg-white hover:bg-teal-100 text-teal-600'
                  }`}
                  title="Set Password"
                >
                  <Settings size={20} />
                </button>

                <button
                  onClick={toggleTheme}
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-dark-card hover:bg-dark-cardHover text-yellow-400 shadow-glow-teal border border-accent-teal/30'
                      : 'bg-white hover:bg-light-cardHover text-indigo-600 shadow-lg border border-teal-200'
                  }`}
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
                </button>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <SearchBar
            theme={theme}
            filters={filters}
            onFiltersChange={setFilters}
            categories={categories}
          />

          {/* View Selector - Only show when not in monthGrid view */}
          {viewMode !== 'monthGrid' && (
            <>
              <div className="mb-6 flex justify-between items-center">
                <button
                  onClick={handleBackToGrid}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    theme === 'dark'
                      ? 'bg-dark-cardHover hover:bg-accent-teal/20 text-accent-teal'
                      : 'bg-gray-100 hover:bg-teal-100 text-teal-600'
                  }`}
                >
                  ← Back to All Months
                </button>
                
                <ViewSelector
                  theme={theme}
                  currentView={viewMode}
                  onViewChange={setViewMode}
                  onTodayClick={handleTodayClick}
                />
              </div>
            </>
          )}

          {/* Main Content Area */}
          {viewMode === 'monthGrid' && (
            <MonthGrid
              theme={theme}
              tasks={filteredTasks}
              year={selectedYear}
              onMonthClick={handleMonthClick}
            />
          )}

          {viewMode === 'month' && (
            <Calendar
              theme={theme}
              tasks={filteredTasks}
              onDateClick={handleDateClick}
              onTaskClick={handleTaskClick}
              onToggleComplete={handleToggleComplete}
              currentDate={currentDate}
              onDateChange={setCurrentDate}
            />
          )}

          {viewMode === 'week' && (
            <WeekView
              theme={theme}
              tasks={filteredTasks}
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              onDateClick={handleDateClick}
              onTaskClick={handleTaskClick}
              onToggleComplete={handleToggleComplete}
            />
          )}

          {viewMode === 'agenda' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TaskList
                theme={theme}
                tasks={pendingTasks}
                onTaskClick={handleTaskClick}
                onToggleComplete={handleToggleComplete}
                onDeleteTask={handleDeleteTask}
                title="📋 Pending Tasks"
              />
              <TaskList
                theme={theme}
                tasks={completedTasks}
                onTaskClick={handleTaskClick}
                onToggleComplete={handleToggleComplete}
                onDeleteTask={handleDeleteTask}
                title="✅ Completed Tasks"
              />
            </div>
          )}

          {/* Task Modal */}
          {isModalOpen && selectedDate && (
            <TaskModal
              theme={theme}
              date={selectedDate}
              task={editingTask}
              onClose={() => {
                setIsModalOpen(false);
                setEditingTask(null);
              }}
              onSave={(task) => {
                if (editingTask && 'id' in task) {
                  handleEditTask(task as Task);
                } else {
                  handleAddTask(task as Omit<Task, 'id'>);
                }
              }}
              onDelete={editingTask ? () => handleDeleteTask(editingTask.id) : undefined}
              categories={categories}
              onAddCategory={handleAddCategory}
            />
          )}

          {/* Pomodoro Timer */}
          {showPomodoro && (
            <PomodoroTimer
              theme={theme}
              onClose={() => setShowPomodoro(false)}
            />
          )}

          {/* Keyboard Shortcuts Modal */}
          {showKeyboardShortcuts && (
            <KeyboardShortcutsModal
              theme={theme}
              shortcuts={keyboardShortcuts}
              onClose={() => setShowKeyboardShortcuts(false)}
            />
          )}
        </div>
      </div>
    </DndContext>
  );
}

export default App;
