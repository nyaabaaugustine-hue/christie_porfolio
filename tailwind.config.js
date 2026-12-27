/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Times New Roman"', 'Georgia', 'serif'],
        sans: ['Manrope', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['Manrope', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      colors: {
        // Theme-aware tokens (driven by CSS variables in index.css)
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        cream: 'rgb(var(--c-cream) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        gold: {
          DEFAULT: 'rgb(var(--c-gold) / <alpha-value>)',
          bright: '#EACF95',
          light: '#EACF95',
          pale: '#F6E7C8',
          deep: '#B88B45',
          50: '#FBF6EC',
          100: '#F6E7C8',
          200: '#EACF95',
          300: '#E2C07E',
          400: '#D6B06C',
          500: '#CDA65C',
          600: '#B88B45',
          700: '#96702F',
          800: '#6E5122',
          900: '#4A3616',
        },
        // Always-dark surfaces
        deep: {
          DEFAULT: '#07182B',
          2: '#0D2942',
          3: '#143A5C',
          ink: '#04111F',
        },
        // Legacy scales kept for compatibility
        navy: {
          DEFAULT: '#07182B',
          50: '#E8ECF1',
          100: '#D1D9E3',
          200: '#A3B3C7',
          300: '#758DAB',
          400: '#47678F',
          500: '#194173',
          600: '#143A5C',
          700: '#0D2942',
          800: '#07182B',
          900: '#04111F',
        },
        charcoal: {
          DEFAULT: '#333333',
          50: '#F5F5F5',
          100: '#E8E8E8',
          200: '#D1D1D1',
          300: '#B9B9B9',
          400: '#A2A2A2',
          500: '#8B8B8B',
          600: '#666666',
          700: '#4D4D4D',
          800: '#333333',
          900: '#1A1A1A',
        },
      },
      boxShadow: {
        editorial: '0 30px 70px -38px rgba(7, 24, 43, 0.35)',
      },
    },
  },
  plugins: [],
}
