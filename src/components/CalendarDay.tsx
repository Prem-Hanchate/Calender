import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle } from 'lucide-react';
import { Theme, Task } from '../types';

interface CalendarDayProps {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  theme: Theme;
  tasks: Task[];
  onClick: () => void;
  onTaskClick: (task: Task) => void;
  onToggleComplete: (taskId: string) => void;
}

const CalendarDay: React.FC<CalendarDayProps> = ({
  date,
  isCurrentMonth,
  isToday,
  theme,
  tasks,
  onClick,
  onTaskClick,
  onToggleComplete,
}) => {
  const hasHoliday = tasks.some(t => t.type === 'holiday');
  const hasImportant = tasks.some(t => t.type === 'important');

  return (
    <motion.div
      whileHover={{ scale: 1.05, zIndex: 10 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`
        relative p-4 rounded-2xl cursor-pointer transition-all duration-300
        min-h-[120px] flex flex-col
        glow-effect
        ${isCurrentMonth ? 'opacity-100' : 'opacity-40'}
        ${isToday && theme === 'dark' ? 'ring-2 ring-accent-teal shadow-glow-teal' : ''}
        ${isToday && theme === 'light' ? 'ring-2 ring-teal-500 shadow-lg' : ''}
        ${hasHoliday && theme === 'dark' ? 'bg-gradient-to-br from-accent-teal to-accent-green shadow-glow-teal' : ''}
        ${hasHoliday && theme === 'light' ? 'bg-gradient-to-br from-teal-400 to-emerald-400 text-white' : ''}
        ${!hasHoliday && theme === 'dark' ? 'bg-dark-cardHover hover:bg-dark-cardHover/80 border border-accent-teal/20' : ''}
        ${!hasHoliday && theme === 'light' ? 'bg-light-card hover:bg-light-cardHover border border-teal-100' : ''}
      `}
    >
      {/* Day Number */}
      <div className="flex justify-between items-start mb-2">
        <span className={`text-3xl font-bold ${
          hasHoliday 
            ? 'text-white' 
            : theme === 'dark' 
              ? 'text-white' 
              : 'text-gray-800'
        }`}>
          {date.getDate()}
        </span>
        
        {hasImportant && !hasHoliday && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-2 h-2 rounded-full bg-red-500 shadow-glow-teal"
          />
        )}
      </div>

      {/* Tasks */}
      <div className="flex-1 flex flex-col gap-1 overflow-hidden">
        {tasks.slice(0, 2).map((task) => (
          <motion.div
            key={task.id}
            whileHover={{ scale: 1.05 }}
            onClick={(e) => {
              e.stopPropagation();
              onTaskClick(task);
            }}
            className={`
              text-[10px] px-2 py-1 rounded-md truncate cursor-pointer
              transition-all duration-200
              ${task.type === 'holiday' 
                ? 'bg-white/90 text-teal-700 font-semibold' 
                : task.completed
                  ? theme === 'dark'
                    ? 'bg-accent-green/30 text-accent-green line-through'
                    : 'bg-emerald-100 text-emerald-700 line-through'
                  : theme === 'dark'
                    ? 'bg-accent-teal/20 text-accent-teal hover:bg-accent-teal/30'
                    : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
              }
            `}
          >
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleComplete(task.id);
                }}
                className="hover:scale-125 transition-transform"
              >
                {task.completed ? (
                  <CheckCircle2 size={10} />
                ) : (
                  <Circle size={10} />
                )}
              </button>
              <span>{task.title}</span>
            </div>
          </motion.div>
        ))}
        
        {tasks.length > 2 && (
          <div className={`text-[10px] px-2 py-1 rounded-md text-center ${
            theme === 'dark' 
              ? 'text-gray-400 bg-dark-bg/50' 
              : 'text-gray-600 bg-gray-100'
          }`}>
            +{tasks.length - 2} more
          </div>
        )}
        
        {tasks.length === 0 && isCurrentMonth && (
          <div className={`text-[10px] text-center mt-2 ${
            hasHoliday 
              ? 'text-white/60' 
              : theme === 'dark' 
                ? 'text-gray-500' 
                : 'text-gray-400'
          }`}>
            Regular Day
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CalendarDay;
