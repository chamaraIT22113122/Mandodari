/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#173D30',
          dark: '#0F2A21',
          light: '#225241',
        },
        ivory: {
          DEFAULT: '#F6F1E7',
          light: '#FAF7F1',
          deep: '#EDE5D6',
          border: '#DDD3C1',
        },
        gold: {
          DEFAULT: '#C4A46A',
          light: '#D7BC8A',
          dark: '#9E7F49',
        },
        sage: {
          DEFAULT: '#A5A58D',
          light: '#C2C2AE',
          dark: '#7A7A65',
        },
        charcoal: {
          DEFAULT: '#332D27',
          muted: '#5C544C',
          soft: '#7E756C',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -24px rgba(23, 61, 48, 0.16)',
      },
    },
  },
  plugins: [],
};
