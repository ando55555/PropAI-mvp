/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#dce6ff',
          200: '#bad0ff',
          300: '#85adff',
          400: '#4d80ff',
          500: '#2355ff',
          600: '#0d34f5',
          700: '#0a27e1',
          800: '#0f21b6',
          900: '#12208f',
          950: '#0d1457',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
