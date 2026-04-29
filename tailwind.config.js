/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        c1: '#7B4FD4',
        c2: '#00D4C8',
        c3: '#A8F060',
        c4: '#9B59F5',
        c5: '#22D3A5',
        bg:  '#04040e',
        bg2: '#080818',
        bg3: '#0c0c22',
      },
      animation: {
        'float': 'floatY 4s ease-in-out infinite',
        'blink': 'blink 1.8s ease-in-out infinite',
        'gradFlow': 'gradFlow 3.5s linear infinite',
        'auraPulse': 'auraPulse 5s ease-in-out infinite',
        'arrowScroll': 'arrowScroll 2s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        floatY: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-10px)' },
        },
        blink: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':     { opacity: '0.3', transform: 'scale(0.6)' },
        },
        gradFlow: {
          '0%':   { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        auraPulse: {
          '0%,100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%':     { opacity: '1',   transform: 'scale(1.06)' },
        },
        arrowScroll: {
          '0%':   { transform: 'translateY(0)', opacity: '1' },
          '80%':  { transform: 'translateY(18px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
