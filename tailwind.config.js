/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#050c1f',
          900: '#0a1733',
          800: '#10224a',
          700: '#1a3166',
          600: '#26438a',
        },
        emergency: {
          DEFAULT: '#e11d2e',
          dark: '#b5121f',
          soft: '#fde8ea',
        },
        whatsapp: { DEFAULT: '#25d366', dark: '#1da851' },
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(10, 23, 51, 0.18)',
        lift: '0 24px 48px -16px rgba(10, 23, 51, 0.28)',
        glow: '0 10px 30px -8px rgba(225, 29, 46, 0.55)',
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.7' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        sirenSweep: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        'pulse-ring': 'pulseRing 1.8s cubic-bezier(0.2, 0.6, 0.4, 1) infinite',
        floaty: 'floaty 3.2s ease-in-out infinite',
        siren: 'sirenSweep 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
