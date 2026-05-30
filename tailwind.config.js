/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        xblack: '#000000',
        xgray: {
          950: '#0a0a0a',
          900: '#16181c',
          800: '#1d1f23',
          700: '#2f3336',
          600: '#536471',
          500: '#71767b',
          400: '#8b98a5',
        },
        chrome: {
          light: '#e7e9ea',
          mid: '#b0b3b8',
          dark: '#71767b',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"SF Pro Display"',
          '"Helvetica Neue"',
          'system-ui',
          'sans-serif',
        ],
        heading: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'metal-gradient':
          'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.08) 100%)',
        'chrome-border':
          'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.15) 100%)',
      },
      boxShadow: {
        metal: '0 0 0 1px rgba(255,255,255,0.08), 0 8px 32px rgba(0,0,0,0.6)',
        glow: '0 0 40px rgba(255,255,255,0.06)',
      },
      animation: {
        shimmer: 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
