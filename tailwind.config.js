/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fdf8f0',
          100: '#f9eddb',
          200: '#f2d7b4',
          300: '#e9bb83',
          400: '#df9750',
          500: '#d87c2e',
          600: '#c96424',
          700: '#a74c1f',
          800: '#873e20',
          900: '#6e341d',
        },
        ink: {
          50: '#f6f6f7',
          100: '#e2e3e5',
          200: '#c4c6cb',
          300: '#9fa2a9',
          400: '#7b7e87',
          500: '#60636c',
          600: '#4c4e56',
          700: '#3e4047',
          800: '#35363b',
          900: '#1a1b1e',
        },
      },
    },
  },
  plugins: [],
}