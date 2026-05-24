/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050a1e',
          900: '#0a1024',
          800: '#0f1633',
          700: '#1a2451',
          600: '#27326b',
          500: '#3a4885',
        },
        gold: {
          700: '#9c7818',
          600: '#b8901f',
          500: '#d4af37',
          400: '#e7c25a',
          300: '#f4c430',
          200: '#f7d76b',
        },
        ink: {
          900: '#0c1230',
          800: '#1a2451',
          700: '#243066',
          600: '#3a4575',
        },
        paper: {
          50: '#fbfaf7',
          100: '#f5f3ee',
          200: '#ebe7dc',
        },
        cream: '#f5f0e1',
      },
      fontFamily: {
        sans: ['Pretendard', 'Pretendard Variable', 'system-ui', 'sans-serif'],
        display: ['"Black Han Sans"', 'Pretendard', 'sans-serif'],
        brush: ['"Gaegu"', 'Pretendard', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 10px 30px -10px rgba(184, 144, 31, 0.4)',
        card: '0 12px 40px -16px rgba(15, 22, 51, 0.18)',
        'card-hover': '0 20px 60px -20px rgba(15, 22, 51, 0.28)',
      },
      backgroundImage: {
        'paper-radial':
          'radial-gradient(ellipse at top, #ffffff 0%, #fbfaf7 60%, #f5f3ee 100%)',
        'gold-line':
          'linear-gradient(90deg, transparent 0%, #b8901f 50%, transparent 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'pulse-soft': 'pulseSoft 2.5s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.75 },
        },
      },
    },
  },
  plugins: [],
};
