import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Trash2, Clock, Flag } from 'lucide-react';
import { Theme, Task } from '../types';

interface TaskListProps {
  theme: Theme;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onToggleComplete: (taskId: string) => void;
  onDeleteTask?: (taskId: string) => void;
  title: string;
}

const TaskList: React.FC<TaskListProps> = ({ 
  theme, 
  tasks, 
  onTaskClick, 
  onToggleComplete,
  onDeleteTask,
  title 
}) => {
  const getTaskTypeColor = (type: Task['type']) => {
    switch (type) {
      case 'holiday': return 'text-pink-400';
      case 'important': return 'text-yellow-400';
      default: return theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    }
  };

  const getPriorityColor = (priority?: Task['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    }
  };

  return (
    <div className={`rounded-2xl p-6 ${
      theme === 'dark'
        ? 'bg-dark-card border border-accent-teal/20'
        : 'bg-white border border-teal-100'
    } shadow-xl`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-xl font-bold ${
          theme === 'dark' ? 'text-white' : 'text-gray-800'
        }`}>
          {title}
        </h3>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          theme === 'dark'
            ? 'bg-accent-teal/20 text-accent-teal'
            : 'bg-teal-100 text-teal-700'
        }`}>
          {tasks.length}
        </span>
      </div>

      {tasks.length === 0 ? (
        <div className={`text-center py-8 ${
          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
        }`}>
          <p>No tasks found</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
          {tasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`p-4 rounded-xl transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'bg-dark-cardHover hover:bg-accent-teal/10 border border-transparent hover:border-accent-teal/30'
                  : 'bg-gray-50 hover:bg-teal-50 border border-transparent hover:border-teal-200'
              } ${task.completed ? 'opacity-60' : ''}`}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleComplete(task.id);
                  }}
                  className="mt-1"
                >
                  {task.completed ? (
                    <CheckCircle2 className="text-accent-teal" size={20} />
                  ) : (
                    <Circle className={theme === 'dark' ? 'text-gray-500' : 'text-gray-400'} size={20} />
                  )}
                </button>

                <div className="flex-1 min-w-0" onClick={() => onTaskClick(task)}>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`font-semibold ${
                      task.completed ? 'line-through' : ''
                    } ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                      {task.title}
                    </h4>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {task.priority && (
                        <Flag size={14} className={getPriorityColor(task.priority)} />
                      )}
                    </div>
                  </div>

                  {task.description && (
                    <p className={`text-sm mt-1 ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {task.description}
                    </p>
                  )}

                  <div className="flex items-center gap-3 mt-2 text-xs">
                    {task.dueTime && (
                      <span className="flex items-center gap-1 text-gray-500">
                        <Clock size={12} />
                        {task.dueTime}
                      </span>
                    )}
                    {task.category && (
                      <span className={`px-2 py-0.5 rounded ${
                        theme === 'dark'
                          ? 'bg-accent-teal/20 text-accent-teal'
                          : 'bg-teal-100 text-teal-700'
                      }`}>
                        {task.category}
                      </span>
                    )}
                    <span className={getTaskTypeColor(task.type)}>
                      {task.type === 'holiday' ? '🎊' : task.type === 'important' ? '⭐' : '📋'}
                    </span>
                    {task.completed && task.type !== 'holiday' && (
                      <span className="text-accent-teal font-semibold">+15 pts</span>
                    )}
                  </div>
                </div>

                {onDeleteTask && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('Delete this task?')) {
                        onDeleteTask(task.id);
                      }
                    }}
                    className={`p-1 rounded transition-all ${
                      theme === 'dark'
                        ? 'text-gray-500 hover:text-red-400 hover:bg-red-500/10'
                        : 'text-gray-400 hover:text-red-600 hover:bg-red-100'
                    }`}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
