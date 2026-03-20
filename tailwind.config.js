/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        chocolate: {
          50: '#fdf8f3',
          100: '#f5e6d3',
          200: '#e8cca1',
          300: '#d9ad6b',
          400: '#c98f3f',
          500: '#b8721f',
          600: '#9d5a1a',
          700: '#7d4615',
          800: '#5f3410',
          900: '#3d1f08',
        },
        oaxaca: {
          gold: '#d4af37',
          red: '#c41e3a',
          cream: '#f5e6d3',
        }
      },
    },
  },
  plugins: [],
}
