/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: '#E63384',
        input: '#E63384',
        ring: '#E63384',
        background: '#0a0a0a',
        foreground: '#CCCCCC',
        base: '#050308',
        dark: '#0a0a0a',
        surface: '#1a1a1a',
        panel: 'rgba(17, 12, 24, 0.58)',
        pink: '#ff4fa3',
        brand: '#E63384',
        hotpink: '#FF1493',
        softtext: '#CCCCCC',
        purple: '#8b5cf6',
        crimson: '#c1124e',
        bluehint: '#4cc9f0',
      },
      fontFamily: {
        display: ['Michroma', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 30px rgba(255, 79, 163, 0.35)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        heroGlow:
          'radial-gradient(circle at top left, rgba(255, 79, 163, 0.2), transparent 35%), radial-gradient(circle at top right, rgba(139, 92, 246, 0.12), transparent 28%), radial-gradient(circle at bottom center, rgba(193, 18, 78, 0.12), transparent 42%)',
      },
    },
  },
  plugins: [],
};
