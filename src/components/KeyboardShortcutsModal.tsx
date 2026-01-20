import { motion, AnimatePresence } from 'framer-motion';
import { X, Command } from 'lucide-react';
import { Theme } from '../types';
import { KeyboardShortcut, formatShortcut } from '../utils/keyboardShortcuts';

interface KeyboardShortcutsModalProps {
  theme: Theme;
  shortcuts: KeyboardShortcut[];
  onClose: () => void;
}

const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  theme,
  shortcuts,
  onClose,
}) => {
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
            w-full max-w-2xl rounded-2xl p-8 shadow-2xl max-h-[80vh] overflow-y-auto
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
                  ? 'bg-gradient-to-br from-accent-teal/20 to-accent-green/20' 
                  : 'bg-gradient-to-br from-teal-100 to-green-100'
              }`}>
                <Command className={`w-6 h-6 ${
                  theme === 'dark' ? 'text-accent-teal' : 'text-teal-600'
                }`} />
              </div>
              <div>
                <h2 className={`text-2xl font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  Keyboard Shortcuts
                </h2>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  Speed up your workflow
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-all hover:scale-110 ${
                theme === 'dark'
                  ? 'hover:bg-gray-700 text-gray-400 hover:text-white'
                  : 'hover:bg-gray-100 text-gray-500 hover:text-gray-900'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Shortcuts List */}
          <div className="space-y-3">
            {shortcuts.map((shortcut, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                  theme === 'dark'
                    ? 'bg-gray-800/50 hover:bg-gray-800'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <span className={`${
                  theme === 'dark' ? 'text-gray-200' : 'text-gray-700'
                }`}>
                  {shortcut.description}
                </span>
                <kbd className={`px-3 py-1 rounded-lg font-mono text-sm font-semibold ${
                  theme === 'dark'
                    ? 'bg-gray-700 text-accent-teal border border-accent-teal/30'
                    : 'bg-white text-teal-600 border border-teal-200'
                }`}>
                  {formatShortcut(shortcut)}
                </kbd>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className={`mt-6 pt-6 border-t ${
            theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <p className={`text-sm text-center ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Press <kbd className="px-2 py-1 mx-1 rounded bg-gray-700 text-xs">?</kbd> anytime to show this help
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default KeyboardShortcutsModal;
