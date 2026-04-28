/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        fg: 'rgb(var(--c-fg) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        border: 'rgb(var(--c-border) / <alpha-value>)',
        card: 'rgb(var(--c-card) / <alpha-value>)',
        'card-2': 'rgb(var(--c-card-2) / <alpha-value>)',
        primary: 'rgb(var(--c-primary) / <alpha-value>)',
        'primary-2': 'rgb(var(--c-primary-2) / <alpha-value>)',
      },
      boxShadow: {
        glass: '0 10px 35px rgba(0,0,0,.18)',
      },
      backdropBlur: {
        glass: '18px',
      },
    },
  },
  plugins: [],
}

