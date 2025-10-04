/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
    './utils/**/*.{js,ts}',
    './app.{js,ts,vue}',
    './error.vue',
    './src/**/*.{vue,js,ts}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: {
          DEFAULT: '#38bdf8',
          dark: '#0ea5e9'
        },
        tile: {
          idle: '#1f2937',
          correct: '#10b981',
          present: '#f59e0b',
          absent: '#4b5563'
        }
      }
    }
  },
  plugins: []
}
