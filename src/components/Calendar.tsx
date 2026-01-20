import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Theme, Task } from '../types';
import { getCalendarDaysWithOffset, getTasksForDate } from '../utils/calendarUtils';
import CalendarDay from './CalendarDay';

interface CalendarProps {
  theme: Theme;
  tasks: Task[];
  onDateClick: (date: Date) => void;
  onTaskClick: (task: Task) => void;
  onToggleComplete: (taskId: string) => void;
  currentDate: Date;
  onDateChange: (date: Date) => void;
}

const DAYS_OF_WEEK = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

const Calendar: React.FC<CalendarProps> = ({ 
  theme, 
  tasks, 
  onDateClick, 
  onTaskClick,
  onToggleComplete,
  currentDate,
  onDateChange
}) => {
  const [showYearPicker, setShowYearPicker] = useState(false);
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const days = getCalendarDaysWithOffset(year, month);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const previousMonth = () => {
    onDateChange(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    onDateChange(new Date(year, month + 1, 1));
  };

  const handleYearChange = (newYear: number) => {
    onDateChange(new Date(newYear, month, 1));
    setShowYearPicker(false);
  };

  const years = Array.from({ length: 21 }, (_, i) => year - 10 + i);

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === month;
  };

  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`rounded-3xl p-8 ${
        theme === 'dark'
          ? 'bg-dark-card border border-accent-teal/20'
          : 'bg-white border border-teal-100'
      } shadow-2xl backdrop-blur-sm calendar-gradient`}
    >
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={previousMonth}
          className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
            theme === 'dark'
              ? 'bg-dark-cardHover hover:bg-accent-teal/20 text-accent-teal'
              : 'bg-light-cardHover hover:bg-teal-100 text-teal-600'
          }`}
        >
          <ChevronLeft size={24} />
        </button>
        
        <div className="relative">
          <button
            onClick={() => setShowYearPicker(!showYearPicker)}
            className={`text-3xl font-bold transition-all hover:scale-105 ${
              theme === 'dark' ? 'text-white hover:text-accent-teal' : 'text-gray-800 hover:text-teal-600'
            }`}
          >
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </button>
          
          {/* Year Picker Dropdown */}
          {showYearPicker && (
            <div className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 p-4 rounded-xl shadow-2xl z-50 ${
              theme === 'dark'
                ? 'bg-dark-card border border-accent-teal/30'
                : 'bg-white border border-teal-200'
            }`} style={{ minWidth: '200px' }}>
              <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto custom-scrollbar">
                {years.map((y) => (
                  <button
                    key={y}
                    onClick={() => handleYearChange(y)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      y === year
                        ? theme === 'dark'
                          ? 'bg-accent-teal text-white'
                          : 'bg-teal-500 text-white'
                        : theme === 'dark'
                          ? 'bg-dark-cardHover text-gray-300 hover:bg-accent-teal/20'
                          : 'bg-gray-100 text-gray-700 hover:bg-teal-100'
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <button
          onClick={nextMonth}
          className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
            theme === 'dark'
              ? 'bg-dark-cardHover hover:bg-accent-teal/20 text-accent-teal'
              : 'bg-light-cardHover hover:bg-teal-100 text-teal-600'
          }`}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-4 mb-4">
        {DAYS_OF_WEEK.map((day) => (
          <div
            key={day}
            className={`text-center text-xs font-semibold uppercase tracking-wider py-3 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-4">
        {days.map((date, index) => {
          if (date === null) {
            return <div key={`empty-${index}`} className="min-h-[120px]" />;
          }
          const dateTasks = getTasksForDate(tasks, date);
          return (
            <CalendarDay
              key={index}
              date={date}
              isCurrentMonth={isCurrentMonth(date)}
              isToday={isToday(date)}
              theme={theme}
              tasks={dateTasks}
              onClick={() => onDateClick(date)}
              onTaskClick={onTaskClick}
              onToggleComplete={onToggleComplete}
            />
          );
        })}
      </div>
    </motion.div>
  );
};

export default Calendar;
