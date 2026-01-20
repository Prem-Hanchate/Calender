import React from 'react';
import { Calendar, CalendarDays, List, Home } from 'lucide-react';
import { Theme, ViewMode } from '../types';

interface ViewSelectorProps {
  theme: Theme;
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  onTodayClick: () => void;
}

const ViewSelector: React.FC<ViewSelectorProps> = ({ 
  theme, 
  currentView, 
  onViewChange,
  onTodayClick 
}) => {
  const views: { mode: ViewMode; icon: React.ReactNode; label: string }[] = [
    { mode: 'month', icon: <Calendar size={18} />, label: 'Month' },
    { mode: 'week', icon: <CalendarDays size={18} />, label: 'Week' },
    { mode: 'agenda', icon: <List size={18} />, label: 'Agenda' },
  ];

  return (
    <div className="flex gap-2 items-center">
      {/* Today Button */}
      <button
        onClick={onTodayClick}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
          theme === 'dark'
            ? 'bg-accent-teal hover:bg-accent-green text-white'
            : 'bg-teal-500 hover:bg-teal-600 text-white'
        }`}
      >
        <Home size={18} />
        Today
      </button>

      {/* View Mode Buttons */}
      <div className={`flex gap-1 p-1 rounded-lg ${
        theme === 'dark' ? 'bg-dark-cardHover' : 'bg-gray-100'
      }`}>
        {views.map(({ mode, icon, label }) => (
          <button
            key={mode}
            onClick={() => onViewChange(mode)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              currentView === mode
                ? theme === 'dark'
                  ? 'bg-accent-teal text-white shadow-lg'
                  : 'bg-teal-500 text-white shadow-lg'
                : theme === 'dark'
                  ? 'text-gray-400 hover:text-white hover:bg-dark-card'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white'
            }`}
          >
            {icon}
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ViewSelector;
