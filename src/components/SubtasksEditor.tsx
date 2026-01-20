import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Trash2, CheckCircle, Circle } from 'lucide-react';
import { useState } from 'react';
import { Theme } from '../types';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

interface SubtasksEditorProps {
  theme: Theme;
  subtasks: Subtask[];
  onChange: (subtasks: Subtask[]) => void;
}

const SubtasksEditor: React.FC<SubtasksEditorProps> = ({
  theme,
  subtasks,
  onChange,
}) => {
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  const handleAddSubtask = () => {
    if (newSubtaskTitle.trim()) {
      const newSubtask: Subtask = {
        id: Date.now().toString(),
        title: newSubtaskTitle.trim(),
        completed: false,
      };
      onChange([...subtasks, newSubtask]);
      setNewSubtaskTitle('');
    }
  };

  const handleToggleSubtask = (id: string) => {
    onChange(
      subtasks.map((st) =>
        st.id === id ? { ...st, completed: !st.completed } : st
      )
    );
  };

  const handleDeleteSubtask = (id: string) => {
    onChange(subtasks.filter((st) => st.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSubtask();
    }
  };

  const completedCount = subtasks.filter((st) => st.completed).length;
  const totalCount = subtasks.length;
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="space-y-3">
      {/* Progress Bar */}
      {totalCount > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
              Subtasks Progress
            </span>
            <span className={theme === 'dark' ? 'text-accent-teal' : 'text-teal-600'}>
              {completedCount}/{totalCount} completed
            </span>
          </div>
          <div className={`h-2 rounded-full overflow-hidden ${
            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
          }`}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-gradient-to-r from-accent-teal to-accent-green"
            />
          </div>
        </div>
      )}

      {/* Subtasks List */}
      <AnimatePresence>
        {subtasks.map((subtask) => (
          <motion.div
            key={subtask.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className={`flex items-center gap-3 p-3 rounded-lg group ${
              theme === 'dark'
                ? 'bg-gray-800/50 hover:bg-gray-800'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <button
              onClick={() => handleToggleSubtask(subtask.id)}
              className="flex-shrink-0 transition-all hover:scale-110"
            >
              {subtask.completed ? (
                <CheckCircle className="w-5 h-5 text-accent-green" />
              ) : (
                <Circle className={`w-5 h-5 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-400'
                }`} />
              )}
            </button>
            <span
              className={`flex-1 ${
                subtask.completed
                  ? `line-through ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`
                  : theme === 'dark'
                  ? 'text-gray-200'
                  : 'text-gray-700'
              }`}
            >
              {subtask.title}
            </span>
            <button
              onClick={() => handleDeleteSubtask(subtask.id)}
              className={`flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all hover:scale-110 ${
                theme === 'dark' ? 'text-red-400 hover:text-red-300' : 'text-red-500 hover:text-red-600'
              }`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Add New Subtask */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newSubtaskTitle}
          onChange={(e) => setNewSubtaskTitle(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a subtask..."
          className={`flex-1 px-4 py-2 rounded-lg border transition-all ${
            theme === 'dark'
              ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-accent-teal focus:ring-2 focus:ring-accent-teal/20'
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20'
          }`}
        />
        <button
          onClick={handleAddSubtask}
          disabled={!newSubtaskTitle.trim()}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            newSubtaskTitle.trim()
              ? theme === 'dark'
                ? 'bg-gradient-to-r from-accent-teal to-accent-green text-white hover:shadow-lg hover:shadow-accent-teal/50'
                : 'bg-gradient-to-r from-teal-500 to-green-500 text-white hover:shadow-lg hover:shadow-teal-500/50'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default SubtasksEditor;
