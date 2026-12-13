import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // === Brand Color Palette ===
        primary: { ...colors.red, 500: '#c91e2f' },
        accent: { ...colors.rose, 500: '#bd1745' },
        // === Neutral ===
        light: {
          bg: '#f9fafb',
          card: '#ffffff',
          text: '#1e293b',
          muted: '#64748b',
        },
        dark: {
          bg: '#0e1116',
          card: '#1a1d25',
          text: '#e2e8f0',
          muted: '#94a3b8',
        },
      },
      boxShadow: {
        soft: '0 4px 15px rgba(0,0,0,0.05)',
        glow: '0 0 15px rgba(225,29,72,0.25)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        calsans: ['Cal Sans', 'sans-serif'],
        satoshi: ['Satoshi', 'sans-serif'], // untuk navbar
        // clash: ["Clash Display", "sans-serif"], // untuk title
        clash: ['Montserrat', 'sans-serif'],
      },
      keyframes: {
        fireflyBlink: {
          '0%, 20%, 40%, 60%, 80%, 100%': { opacity: '0.2' },
          '10%, 30%, 50%, 70%, 90%': { opacity: '1' },
        },
        float: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
          '100%': { transform: 'translateY(0px)' },
        },
      },
      animation: {
        firefly: 'fireflyBlink 3s infinite ease-in-out',
        float: 'float 4s infinite ease-in-out',
      },
    },
  },
  plugins: [],
};
