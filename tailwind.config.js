/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,jsx,mjs}",
  ],
  theme: {
    extend: {
      colors: {
        grade: {
          excellent: '#059669',
          good: '#0369a1',
          satisfactory: '#b45309',
          poor: '#dc2626',
          absent: '#6b7280',
          excused: '#7c3aed',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
