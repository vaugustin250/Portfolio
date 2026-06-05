/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        inter: ['Inter', 'sans-serif']
      },
      colors: {
        bg: 'var(--bg)',
        card: 'var(--card)',
        accent: 'var(--accent)',
        accent2: 'var(--accent2)',
        border: 'var(--border)',
        text: 'var(--text)',
        muted: 'var(--muted)'
      },
      boxShadow: {
        glow: '0 0 35px rgba(0, 229, 176, 0.22)',
        amber: '0 0 30px rgba(245, 166, 35, 0.22)'
      },
      animation: {
        floatUp: 'floatUp 14s linear infinite',
        blink: 'blink 1s steps(2, start) infinite',
        shimmer: 'shimmer 2.4s linear infinite'
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translate3d(0, 30px, 0) scale(1)', opacity: '0' },
          '10%': { opacity: '0.75' },
          '90%': { opacity: '0.3' },
          '100%': { transform: 'translate3d(0, -110vh, 0) scale(0.65)', opacity: '0' }
        },
        blink: {
          '0%, 45%': { opacity: '1' },
          '46%, 100%': { opacity: '0' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' }
        }
      }
    }
  },
  plugins: []
}
