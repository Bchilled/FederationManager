/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/renderer/**/*.{html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fm: {
          black:   '#050505',
          bg:      '#0d0d0d',
          card:    '#141414',
          border:  '#242424',
          gold:    '#d4a017',
          'gold-light': '#f0c040',
          red:     '#c0392b',
          'red-dark': '#96281b',
          green:   '#27ae60',
          blue:    '#2980b9',
          purple:  '#8e44ad',
          text:    '#e8e6e3',
          muted:   '#7a7774',
          dim:     '#3a3835',
        }
      },
      fontFamily: {
        display: ['"Impact"', '"Arial Black"', 'sans-serif'],
        body:    ['"Segoe UI"', 'Tahoma', 'Geneva', 'sans-serif'],
        mono:    ['"Courier New"', 'Courier', 'monospace'],
      },
      animation: {
        'fade-in':   'fadeIn 1s ease-in forwards',
        'fade-out':  'fadeOut 1s ease-out forwards',
        'slide-up':  'slideUp 0.4s ease-out forwards',
        'pulse-slow':'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'ticker':    'ticker 20s linear infinite',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeOut: { '0%': { opacity: '1' }, '100%': { opacity: '0' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        ticker:  { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(-100%)' } },
      }
    }
  },
  plugins: []
}
