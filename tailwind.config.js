/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Indian Government Identity Colors
        'govt': {
          'deep-blue': {
            50: '#eff6ff',
            100: '#dbeafe',
            200: '#bfdbfe',
            300: '#93c5fd',
            400: '#60a5fa',
            500: '#3b82f6',
            600: '#1e40af', // Primary Deep Blue
            700: '#1e3a8a',
            800: '#1e3a8a',
            900: '#1e3a8a',
          },
          'saffron': {
            50: '#fff7ed',
            100: '#ffedd5',
            200: '#fed7aa',
            300: '#fdba74',
            400: '#fb923c',
            500: '#ff8c00', // Primary Saffron Orange
            600: '#ea580c',
            700: '#c2410c',
            800: '#9a3412',
            900: '#7c2d12',
          },
          'safety-green': {
            50: '#f0fdf4',
            100: '#dcfce7',
            200: '#bbf7d0',
            300: '#86efac',
            400: '#4ade80',
            500: '#22c55e', // Safety Green
            600: '#16a34a',
            700: '#15803d',
            800: '#166534',
            900: '#14532d',
          }
        },
        // Alert and Status Colors
        'alert': {
          'emergency': '#dc2626', // High contrast red
          'warning': '#f59e0b',   // Amber
          'success': '#10b981',   // Emerald
          'info': '#3b82f6',      // Blue
        }
      },
      fontFamily: {
        'govt': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'govt-card': '0 1px 3px 0 rgba(30, 64, 175, 0.1), 0 1px 2px 0 rgba(30, 64, 175, 0.06)',
        'govt-elevated': '0 4px 6px -1px rgba(30, 64, 175, 0.1), 0 2px 4px -1px rgba(30, 64, 175, 0.06)',
        'emergency': '0 0 0 3px rgba(220, 38, 38, 0.3)',
      },
      animation: {
        'pulse-emergency': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-alert': 'bounce 1s infinite',
      }
    },
  },
  plugins: [],
};
