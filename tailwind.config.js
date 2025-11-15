// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#EFECE3',
          soft: '#8FABD4',
          deep: '#4A70A9',
          black: '#000000',
        },
        neutral: {
          50: '#FAF9F6',
          100: '#F1EEE6',
          200: '#E2DDD0',
          300: '#CFC6B4',
          400: '#AFA28A',
          500: '#8F8167',
          600: '#6E624B',
          700: '#504733',
          800: '#332D1F',
          900: '#19150F',
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 45px -20px rgba(74, 112, 169, 0.35)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(to right, #EFECE3, #8FABD4, #4A70A9)',
      },
    }
  },
  plugins: [],
}