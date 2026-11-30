/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#07111F',
        panel: '#0D1B2A',
        electric: '#2F80ED',
        glow: '#43E6E0',
        soft: '#9B8CFF',
        mute: '#CBD5E1',
        good: '#54D6A0',
        warn: '#FFBE69',
        bad: '#FF6B7A',
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(67,230,224,0.35)',
        violet: '0 0 24px rgba(155,140,255,0.35)',
      },
    },
  },
  plugins: [],
};
