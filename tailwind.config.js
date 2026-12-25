/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: 'rgb(var(--color-navy-950) / <alpha-value>)',
          900: 'rgb(var(--color-navy-900) / <alpha-value>)',
          800: 'rgb(var(--color-navy-800) / <alpha-value>)',
          700: 'rgb(var(--color-navy-700) / <alpha-value>)'
        },
        gold: {
          200: 'rgb(var(--color-gold-200) / <alpha-value>)',
          300: 'rgb(var(--color-gold-300) / <alpha-value>)',
          400: 'rgb(var(--color-gold-400) / <alpha-value>)',
          500: 'rgb(var(--color-gold-500) / <alpha-value>)',
          600: 'rgb(var(--color-gold-600) / <alpha-value>)'
        },
        ivory: 'rgb(var(--color-ivory) / <alpha-value>)',
        slateMuted: 'rgb(var(--color-slate-muted) / <alpha-value>)'
      },
      fontFamily: {
        kannada: ['"Noto Sans Kannada"', '"Nirmala UI"', 'Tunga', 'system-ui', 'sans-serif'],
        sans: ['system-ui', '"Noto Sans Kannada"', '"Nirmala UI"', 'sans-serif'],
        serifLegal: ['"Noto Serif"', 'Georgia', 'serif']
      },
      boxShadow: {
        institutional: '0 14px 36px -14px var(--shadow-institutional), 0 0 0 1px rgba(200, 164, 93, 0.18)',
        emblemGlow: '0 0 65px -6px rgba(229, 201, 135, 0.48)'
      }
    }
  },
  plugins: []
};