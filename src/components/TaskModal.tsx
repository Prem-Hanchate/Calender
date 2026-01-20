import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Trash2, Calendar as CalendarIcon, Tag, Clock, Bell, CheckSquare } from 'lucide-react';
import { Theme, Task, Subtask } from '../types';
import { formatDate } from '../utils/calendarUtils';
import SubtasksEditor from './SubtasksEditor';

interface TaskModalProps {
  theme: Theme;
  date: Date;
  task?: Task | null;
  onClose: () => void;
  onSave: (task: Omit<Task, 'id'> | Task) => void;
  onDelete?: () => void;
  categories: string[];
  onAddCategory: (category: string) => void;
}

const TaskModal: React.FC<TaskModalProps> = ({
  theme,
  date,
  task,
  onClose,
  onSave,
  onDelete,
  categories,
  onAddCategory,
}) => {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [taskType, setTaskType] = useState<Task['type']>(task?.type || 'regular');
  const [completed, setCompleted] = useState(task?.completed || false);
  const [priority, setPriority] = useState<Task['priority']>(task?.priority || 'medium');
  const [category, setCategory] = useState(task?.category || '');
  const [dueTime, setDueTime] = useState(task?.dueTime || '');
  const [reminder, setReminder] = useState(task?.reminder || 0);
  const [newCategory, setNewCategory] = useState('');
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [subtasks, setSubtasks] = useState<Subtask[]>(task?.subtasks || []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      date: date.toISOString().split('T')[0],
      type: taskType,
      completed,
      priority,
      category: category || undefined,
      dueTime: dueTime || undefined,
      reminder: reminder || undefined,
      subtasks: subtasks.length > 0 ? subtasks : undefined,
      createdAt: task?.createdAt || new Date().toISOString(),
      completedAt: completed && !task?.completed ? new Date().toISOString() : task?.completedAt,
    };

    if (task) {
      onSave({ ...taskData, id: task.id } as Task);
    } else {
      onSave(taskData);
    }
  };

  const handleAddNewCategory = () => {
    if (newCategory.trim()) {
      onAddCategory(newCategory.trim());
      setCategory(newCategory.trim());
      setNewCategory('');
      setShowNewCategory(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className={`
            w-full max-w-lg rounded-2xl p-8 shadow-2xl
            ${theme === 'dark'
              ? 'bg-dark-card border border-accent-teal/30'
              : 'bg-white border border-teal-100'
            }
          `}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl ${
                theme === 'dark' 
                  ? 'bg-accent-teal/20 text-accent-teal' 
                  : 'bg-teal-100 text-teal-600'
              }`}>
                <CalendarIcon size={24} />
              </div>
              <div>
                <h2 className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-800'
                }`}>
                  {task ? 'Edit Task' : 'Add Task'}
                </h2>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {formatDate(date)}
                </p>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-all duration-200 ${
                theme === 'dark'
                  ? 'hover:bg-dark-cardHover text-gray-400 hover:text-white'
                  : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
            >
              <X size={24} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title Input */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Task Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title..."
                required
                className={`
                  w-full px-4 py-3 rounded-xl outline-none transition-all duration-200
                  ${theme === 'dark'
                    ? 'bg-dark-cardHover border border-accent-teal/20 text-white placeholder-gray-500 focus:border-accent-teal focus:shadow-glow-teal'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-200'
                  }
                `}
              />
            </div>

            {/* Description Input */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add details about this task..."
                rows={3}
                className={`
                  w-full px-4 py-3 rounded-xl outline-none transition-all duration-200 resize-none
                  ${theme === 'dark'
                    ? 'bg-dark-cardHover border border-accent-teal/20 text-white placeholder-gray-500 focus:border-accent-teal focus:shadow-glow-teal'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-200'
                  }
                `}
              />
            </div>

            {/* Task Type */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Task Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['regular', 'important', 'holiday'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setTaskType(type)}
                    className={`
                      px-4 py-3 rounded-xl capitalize transition-all duration-200 font-medium
                      ${taskType === type
                        ? theme === 'dark'
                          ? 'bg-accent-teal text-white shadow-glow-teal'
                          : 'bg-teal-500 text-white shadow-lg'
                        : theme === 'dark'
                          ? 'bg-dark-cardHover text-gray-400 hover:bg-dark-cardHover/80 border border-accent-teal/20'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }
                    `}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Priority */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Priority
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['low', 'medium', 'high'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`
                      px-4 py-3 rounded-xl capitalize transition-all duration-200 font-medium
                      ${priority === p
                        ? p === 'high' ? 'bg-red-500 text-white'
                        : p === 'medium' ? 'bg-yellow-500 text-white'
                        : 'bg-blue-500 text-white'
                        : theme === 'dark'
                          ? 'bg-dark-cardHover text-gray-400 hover:bg-dark-cardHover/80 border border-accent-teal/20'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }
                    `}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <Tag size={16} />
                Category
              </label>
              <div className="flex gap-2">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`
                    flex-1 px-4 py-3 rounded-xl outline-none transition-all duration-200
                    ${theme === 'dark'
                      ? 'bg-dark-cardHover border border-accent-teal/20 text-white focus:border-accent-teal'
                      : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-teal-500'
                    }
                  `}
                >
                  <option value="">None</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setShowNewCategory(!showNewCategory)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all ${
                    theme === 'dark'
                      ? 'bg-accent-teal/20 text-accent-teal hover:bg-accent-teal/30'
                      : 'bg-teal-100 text-teal-600 hover:bg-teal-200'
                  }`}
                >
                  + New
                </button>
              </div>
              {showNewCategory && (
                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="New category name"
                    className={`
                      flex-1 px-4 py-2 rounded-xl outline-none transition-all duration-200
                      ${theme === 'dark'
                        ? 'bg-dark-cardHover border border-accent-teal/20 text-white placeholder-gray-500'
                        : 'bg-gray-50 border border-gray-200 text-gray-900'
                      }
                    `}
                  />
                  <button
                    type="button"
                    onClick={handleAddNewCategory}
                    className={`px-4 py-2 rounded-xl font-medium ${
                      theme === 'dark'
                        ? 'bg-accent-teal text-white'
                        : 'bg-teal-500 text-white'
                    }`}
                  >
                    Add
                  </button>
                </div>
              )}
            </div>

            {/* Due Time */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <Clock size={16} />
                Due Time (Optional)
              </label>
              <input
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className={`
                  w-full px-4 py-3 rounded-xl outline-none transition-all duration-200
                  ${theme === 'dark'
                    ? 'bg-dark-cardHover border border-accent-teal/20 text-white focus:border-accent-teal'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-teal-500'
                  }
                `}
              />
            </div>

            {/* Reminder */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <Bell size={16} />
                Reminder
              </label>
              <select
                value={reminder}
                onChange={(e) => setReminder(Number(e.target.value))}
                className={`
                  w-full px-4 py-3 rounded-xl outline-none transition-all duration-200
                  ${theme === 'dark'
                    ? 'bg-dark-cardHover border border-accent-teal/20 text-white focus:border-accent-teal'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-teal-500'
                  }
                `}
              >
                <option value={0}>No reminder</option>
                <option value={15}>15 minutes before</option>
                <option value={30}>30 minutes before</option>
                <option value={60}>1 hour before</option>
                <option value={1440}>1 day before</option>
              </select>
            </div>

            {/* Subtasks */}
            <div>
              <label className={`flex items-center gap-2 text-sm font-medium mb-3 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <CheckSquare size={16} />
                Subtasks
              </label>
              <SubtasksEditor
                theme={theme}
                subtasks={subtasks}
                onChange={setSubtasks}
              />
            </div>

            {/* Completed Checkbox */}
            {task && (
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="completed"
                  checked={completed}
                  onChange={(e) => setCompleted(e.target.checked)}
                  className="w-5 h-5 rounded accent-teal-500 cursor-pointer"
                />
                <label
                  htmlFor="completed"
                  className={`text-sm font-medium cursor-pointer ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Mark as completed
                </label>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className={`
                  flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl
                  font-semibold transition-all duration-200 transform hover:scale-105
                  ${theme === 'dark'
                    ? 'bg-accent-teal hover:bg-accent-green text-white shadow-glow-teal'
                    : 'bg-teal-500 hover:bg-teal-600 text-white shadow-lg'
                  }
                `}
              >
                <Save size={20} />
                {task ? 'Update Task' : 'Save Task'}
              </button>
              
              {task && onDelete && (
                <button
                  type="button"
                  onClick={onDelete}
                  className={`
                    px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105
                    ${theme === 'dark'
                      ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30'
                      : 'bg-red-100 hover:bg-red-200 text-red-600'
                    }
                  `}
                >
                  <Trash2 size={20} />
                </button>
              )}
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TaskModal;
