/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0a0f1a',
          card: '#111827',
          cardHover: '#1f2937',
        },
        light: {
          bg: '#f3f4f6',
          card: '#ffffff',
          cardHover: '#f9fafb',
        },
        accent: {
          teal: '#14b8a6',
          green: '#10b981',
          emerald: '#34d399',
        }
      },
      boxShadow: {
        'glow-teal': '0 0 20px rgba(20, 184, 166, 0.4)',
        'glow-green': '0 0 20px rgba(16, 185, 129, 0.4)',
        'glow-emerald': '0 0 15px rgba(52, 211, 153, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', boxShadow: '0 0 20px rgba(20, 184, 166, 0.4)' },
          '50%': { opacity: '1', boxShadow: '0 0 40px rgba(20, 184, 166, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
