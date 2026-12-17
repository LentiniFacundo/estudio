/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f2f0eb',
        chalk: '#faf9f6',
        ink: { DEFAULT: '#1b1b19', soft: '#3a3935' },
        stone: { DEFAULT: '#6b665d', light: '#a29d93' },
        oxide: '#8e4a32'
      },
      fontFamily: {
        serif: ['"Newsreader Variable"', 'Newsreader', 'Georgia', 'serif'],
        sans: ['"Inter Tight Variable"', '"Inter Tight"', 'system-ui', 'sans-serif']
      },
      fontSize: {
        label: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.14em' }]
      },
      maxWidth: { frame: '96rem' },
      transitionTimingFunction: { arch: 'cubic-bezier(.2,.7,.1,1)' },
      keyframes: {
        settle: { '0%': { transform: 'scale(1.06)' }, '100%': { transform: 'scale(1)' } },
        fade: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        rise: { '0%': { opacity: 0, transform: 'translateY(14px)' }, '100%': { opacity: 1, transform: 'none' } }
      },
      animation: {
        settle: 'settle 2.4s cubic-bezier(.2,.7,.1,1) both',
        fade: 'fade .5s ease-out both',
        rise: 'rise .9s cubic-bezier(.2,.7,.1,1) both'
      }
    }
  },
  plugins: []
}
