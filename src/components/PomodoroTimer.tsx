import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Play, Pause, RotateCcw, X, Settings } from 'lucide-react';
import { Theme } from '../types';

interface PomodoroTimerProps {
  theme: Theme;
  onClose: () => void;
}

const PomodoroTimer: React.FC<PomodoroTimerProps> = ({ theme, onClose }) => {
  const [workDuration, setWorkDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive) {
      interval = window.setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            // Timer completed
            setIsActive(false);
            if (mode === 'work') {
              setMode('break');
              setMinutes(breakDuration);
            } else {
              setMode('work');
              setMinutes(workDuration);
            }
            // Play notification sound or show notification
            if (Notification.permission === 'granted') {
              new Notification('Pomodoro Timer', {
                body: mode === 'work' ? 'Time for a break!' : 'Back to work!',
              });
            }
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, minutes, seconds, mode, workDuration, breakDuration]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMinutes(mode === 'work' ? workDuration : breakDuration);
    setSeconds(0);
  };

  const handleSettingsUpdate = () => {
    setIsActive(false);
    setMinutes(mode === 'work' ? workDuration : breakDuration);
    setSeconds(0);
    setShowSettings(false);
  };

  const progress = mode === 'work'
    ? ((workDuration * 60 - (minutes * 60 + seconds)) / (workDuration * 60)) * 100
    : ((breakDuration * 60 - (minutes * 60 + seconds)) / (breakDuration * 60)) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`fixed bottom-6 right-6 w-80 p-6 rounded-2xl shadow-2xl z-50 ${
        theme === 'dark'
          ? 'bg-dark-card border border-accent-teal/30'
          : 'bg-white border border-teal-100'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock size={20} className={theme === 'dark' ? 'text-accent-teal' : 'text-teal-600'} />
          <h3 className={`font-semibold ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Pomodoro Timer
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-1 rounded-lg transition-all ${
              theme === 'dark'
                ? 'hover:bg-dark-cardHover text-gray-400 hover:text-white'
                : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
          >
            <Settings size={18} />
          </button>
          <button
            onClick={onClose}
            className={`p-1 rounded-lg transition-all ${
              theme === 'dark'
                ? 'hover:bg-dark-cardHover text-gray-400 hover:text-white'
                : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => {
            setMode('work');
            setMinutes(workDuration);
            setSeconds(0);
            setIsActive(false);
          }}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            mode === 'work'
              ? theme === 'dark'
                ? 'bg-accent-teal text-white'
                : 'bg-teal-500 text-white'
              : theme === 'dark'
                ? 'bg-dark-cardHover text-gray-400'
                : 'bg-gray-100 text-gray-600'
          }`}
        >
          Work
        </button>
        <button
          onClick={() => {
            setMode('break');
            setMinutes(breakDuration);
            setSeconds(0);
            setIsActive(false);
          }}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            mode === 'break'
              ? theme === 'dark'
                ? 'bg-accent-teal text-white'
                : 'bg-teal-500 text-white'
              : theme === 'dark'
                ? 'bg-dark-cardHover text-gray-400'
                : 'bg-gray-100 text-gray-600'
          }`}
        >
          Break
        </button>
      </div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mb-4 overflow-hidden"
          >
            <div className={`p-4 rounded-lg ${
              theme === 'dark' ? 'bg-dark-cardHover' : 'bg-gray-50'
            }`}>
              <div className="space-y-3">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Work Duration (minutes)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={workDuration}
                    onChange={(e) => setWorkDuration(Math.max(1, Math.min(60, parseInt(e.target.value) || 1)))}
                    className={`w-full px-3 py-2 rounded-lg border ${
                      theme === 'dark'
                        ? 'bg-dark-card border-accent-teal/30 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    } focus:outline-none focus:ring-2 focus:ring-accent-teal`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Break Duration (minutes)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={breakDuration}
                    onChange={(e) => setBreakDuration(Math.max(1, Math.min(30, parseInt(e.target.value) || 1)))}
                    className={`w-full px-3 py-2 rounded-lg border ${
                      theme === 'dark'
                        ? 'bg-dark-card border-accent-teal/30 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                    } focus:outline-none focus:ring-2 focus:ring-accent-teal`}
                  />
                </div>
                <button
                  onClick={handleSettingsUpdate}
                  className={`w-full py-2 rounded-lg text-sm font-semibold transition-all ${
                    theme === 'dark'
                      ? 'bg-accent-teal hover:bg-accent-green text-white'
                      : 'bg-teal-500 hover:bg-teal-600 text-white'
                  }`}
                >
                  Apply Settings
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Timer Display */}
      <div className="relative mb-6">
        <svg className="w-full h-48" viewBox="0 0 200 200">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke={theme === 'dark' ? '#1f2937' : '#e5e7eb'}
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke={theme === 'dark' ? '#14b8a6' : '#14b8a6'}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 80}`}
            strokeDashoffset={`${2 * Math.PI * 80 * (1 - progress / 100)}`}
            transform="rotate(-90 100 100)"
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`text-5xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        <button
          onClick={toggleTimer}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all ${
            theme === 'dark'
              ? 'bg-accent-teal hover:bg-accent-green text-white'
              : 'bg-teal-500 hover:bg-teal-600 text-white'
          }`}
        >
          {isActive ? <Pause size={20} /> : <Play size={20} />}
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetTimer}
          className={`px-4 py-3 rounded-xl transition-all ${
            theme === 'dark'
              ? 'bg-dark-cardHover hover:bg-dark-cardHover/80 text-gray-400'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
          }`}
        >
          <RotateCcw size={20} />
        </button>
      </div>
    </motion.div>
  );
};

export default PomodoroTimer;
