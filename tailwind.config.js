/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0A1222',
        paper: '#F5F7FA',
        film: {
          50: '#EEF5FF',
          100: '#D9E8FF',
          200: '#B6D2FF',
          300: '#85B3FF',
          400: '#4F8DFB',
          500: '#2A6BF2',
          600: '#1B54D9',
          700: '#1843AE',
          800: '#183A8A',
          900: '#16306B',
        },
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        sheen: {
          '0%, 60%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(320%) skewX(-20deg)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        sheen: 'sheen 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
