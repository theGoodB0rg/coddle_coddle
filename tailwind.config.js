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
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', '"Cascadia Code"', 'Consolas', 'monospace']
      },
      colors: {
        brand: {
          DEFAULT: '#38bdf8',
          dark: '#0ea5e9'
        },
        option: {
          idle: '#1f2937',
          correct: '#10b981',
          wrong: '#ef4444',
          disabled: '#4b5563'
        }
      }
    }
  },
  plugins: []
}
