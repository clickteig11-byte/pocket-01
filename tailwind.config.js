/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        chalk: '#F8F9FA',
        cobalt: '#2563EB',
        marigold: '#FFB800',
        slateink: '#111827',
      },
    },
  },
  plugins: [],
};
