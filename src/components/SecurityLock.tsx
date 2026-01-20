import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { Theme } from '../types';
import { verifyPassword } from '../utils/securityUtils';

interface SecurityLockProps {
  theme: Theme;
  passwordHash: string;
  onUnlock: () => void;
}

const SecurityLock: React.FC<SecurityLockProps> = ({ theme, passwordHash, onUnlock }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyPassword(password, passwordHash)) {
      onUnlock();
    } else {
      setError('Incorrect password');
      setPassword('');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-dark-bg via-gray-900 to-dark-bg' 
        : 'bg-gradient-to-br from-light-bg via-blue-50 to-light-bg'
    }`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`w-full max-w-md p-8 rounded-2xl ${
          theme === 'dark'
            ? 'bg-dark-card border border-accent-teal/30'
            : 'bg-white border border-teal-100'
        } shadow-2xl`}
      >
        <div className="text-center mb-8">
          <div className={`inline-block p-4 rounded-full mb-4 ${
            theme === 'dark' ? 'bg-accent-teal/20' : 'bg-teal-100'
          }`}>
            <Lock size={48} className={theme === 'dark' ? 'text-accent-teal' : 'text-teal-600'} />
          </div>
          <h2 className={`text-3xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Calendar Locked
          </h2>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Enter your password to unlock
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              autoFocus
              className={`w-full px-4 py-3 pr-12 rounded-xl outline-none transition-all ${
                theme === 'dark'
                  ? 'bg-dark-cardHover border border-accent-teal/20 text-white placeholder-gray-500 focus:border-accent-teal'
                  : 'bg-gray-50 border border-gray-200 text-gray-900 focus:border-teal-500'
              } ${error ? 'border-red-500' : ''}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-sm text-center"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            className={`w-full py-3 rounded-xl font-semibold transition-all ${
              theme === 'dark'
                ? 'bg-accent-teal hover:bg-accent-green text-white'
                : 'bg-teal-500 hover:bg-teal-600 text-white'
            } shadow-glow-teal`}
          >
            Unlock
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default SecurityLock;
