import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Theme, Task } from '../types';
import { getTasksForDate } from '../utils/calendarUtils';
import CalendarDay from './CalendarDay';

interface WeekViewProps {
  theme: Theme;
  tasks: Task[];
  currentDate: Date;
  onDateChange: (date: Date) => void;
  onDateClick: (date: Date) => void;
  onTaskClick: (task: Task) => void;
  onToggleComplete: (taskId: string) => void;
}

const DAYS_OF_WEEK = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

const WeekView: React.FC<WeekViewProps> = ({
  theme,
  tasks,
  currentDate,
  onDateChange,
  onDateClick,
  onTaskClick,
  onToggleComplete
}) => {
  const getWeekDays = (date: Date): Date[] => {
    const curr = new Date(date);
    const day = curr.getDay();
    const diff = curr.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    const monday = new Date(curr.setDate(diff));
    
    const week: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const weekDay = new Date(monday);
      weekDay.setDate(monday.getDate() + i);
      week.push(weekDay);
    }
    return week;
  };

  const weekDays = getWeekDays(currentDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const previousWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    onDateChange(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    onDateChange(newDate);
  };

  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  const formatWeekRange = () => {
    const start = weekDays[0];
    const end = weekDays[6];
    const startStr = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endStr = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return `${startStr} - ${endStr}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-3xl p-8 ${
        theme === 'dark'
          ? 'bg-dark-card border border-accent-teal/20'
          : 'bg-white border border-teal-100'
      } shadow-2xl`}
    >
      {/* Week Navigation */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={previousWeek}
          className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
            theme === 'dark'
              ? 'bg-dark-cardHover hover:bg-accent-teal/20 text-accent-teal'
              : 'bg-light-cardHover hover:bg-teal-100 text-teal-600'
          }`}
        >
          <ChevronLeft size={24} />
        </button>

        <h2 className={`text-2xl font-bold ${
          theme === 'dark' ? 'text-white' : 'text-gray-800'
        }`}>
          Week of {formatWeekRange()}
        </h2>

        <button
          onClick={nextWeek}
          className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
            theme === 'dark'
              ? 'bg-dark-cardHover hover:bg-accent-teal/20 text-accent-teal'
              : 'bg-light-cardHover hover:bg-teal-100 text-teal-600'
          }`}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Week Days */}
      <div className="grid grid-cols-7 gap-3">
        {weekDays.map((date, index) => {
          const dayTasks = getTasksForDate(tasks, date);
          
          return (
            <div key={index} className="flex flex-col">
              <div className={`text-center py-2 text-sm font-semibold ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {DAYS_OF_WEEK[index].slice(0, 3)}
              </div>
              
              <CalendarDay
                date={date}
                isCurrentMonth={true}
                isToday={isToday(date)}
                tasks={dayTasks}
                theme={theme}
                onClick={() => onDateClick(date)}
                onTaskClick={onTaskClick}
                onToggleComplete={onToggleComplete}
              />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default WeekView;
