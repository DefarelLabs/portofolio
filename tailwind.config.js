/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,css}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#050811',
        surface: '#0b1120',
        cyanGlow: '#06b6d4',
        emeraldGlow: '#10b981',
        violetGlow: '#8b5cf6',
      },
    },
  },
  plugins: [],
};
