import React from 'react';
import { motion } from 'framer-motion';
import { Theme, Task } from '../types';

interface MonthGridProps {
  theme: Theme;
  tasks: Task[];
  year: number;
  onMonthClick: (month: number) => void;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const MonthGrid: React.FC<MonthGridProps> = ({ theme, tasks, year, onMonthClick }) => {
  const getMonthStats = (month: number) => {
    const monthTasks = tasks.filter(task => {
      const taskDate = new Date(task.date);
      return taskDate.getFullYear() === year && taskDate.getMonth() === month;
    });

    const totalTasks = monthTasks.length;
    const completedTasks = monthTasks.filter(t => t.completed).length;
    const holidays = monthTasks.filter(t => t.type === 'holiday').length;
    const importantTasks = monthTasks.filter(t => t.type === 'important' && !t.completed).length;

    return { totalTasks, completedTasks, holidays, importantTasks };
  };

  const isCurrentMonth = (month: number) => {
    const now = new Date();
    return now.getFullYear() === year && now.getMonth() === month;
  };

  return (
    <div className={`rounded-3xl p-8 ${
      theme === 'dark'
        ? 'bg-dark-card border border-accent-teal/20'
        : 'bg-white border border-teal-100'
    } shadow-2xl`}>
      <h2 className={`text-3xl font-bold mb-8 text-center ${
        theme === 'dark' ? 'text-white' : 'text-gray-800'
      }`}>
        {year}
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {MONTHS.map((monthName, index) => {
          const stats = getMonthStats(index);
          const isCurrent = isCurrentMonth(index);

          return (
            <motion.button
              key={index}
              onClick={() => onMonthClick(index)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`p-6 rounded-xl transition-all ${
                isCurrent
                  ? theme === 'dark'
                    ? 'bg-accent-teal/20 border-2 border-accent-teal shadow-lg'
                    : 'bg-teal-100 border-2 border-teal-500 shadow-lg'
                  : theme === 'dark'
                    ? 'bg-dark-cardHover hover:bg-accent-teal/10 border border-accent-teal/20'
                    : 'bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-300'
              }`}
            >
              <div className={`text-lg font-bold mb-3 ${
                isCurrent
                  ? theme === 'dark' ? 'text-accent-teal' : 'text-teal-600'
                  : theme === 'dark' ? 'text-white' : 'text-gray-800'
              }`}>
                {monthName}
              </div>

              <div className="space-y-2 text-sm">
                {stats.totalTasks > 0 ? (
                  <>
                    <div className={`flex items-center justify-between ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      <span>📋 Tasks:</span>
                      <span className="font-semibold">{stats.totalTasks}</span>
                    </div>

                    {stats.completedTasks > 0 && (
                      <div className={`flex items-center justify-between ${
                        theme === 'dark' ? 'text-green-400' : 'text-green-600'
                      }`}>
                        <span>✅ Done:</span>
                        <span className="font-semibold">{stats.completedTasks}</span>
                      </div>
                    )}

                    {stats.holidays > 0 && (
                      <div className={`flex items-center justify-between ${
                        theme === 'dark' ? 'text-pink-400' : 'text-pink-600'
                      }`}>
                        <span>🎊 Holidays:</span>
                        <span className="font-semibold">{stats.holidays}</span>
                      </div>
                    )}

                    {stats.importantTasks > 0 && (
                      <div className={`flex items-center justify-between ${
                        theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'
                      }`}>
                        <span>⭐ Pending:</span>
                        <span className="font-semibold">{stats.importantTasks}</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className={`text-center py-2 ${
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                  }`}>
                    No tasks
                  </div>
                )}
              </div>

              {isCurrent && (
                <div className={`mt-3 text-xs font-semibold ${
                  theme === 'dark' ? 'text-accent-teal' : 'text-teal-600'
                }`}>
                  • Current Month
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default MonthGrid;
