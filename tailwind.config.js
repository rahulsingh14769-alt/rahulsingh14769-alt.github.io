/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        night: {
          50: '#f4f5f7',
          100: '#e6e8ec',
          200: '#c5c9d2',
          300: '#9aa1b0',
          400: '#6f788a',
          500: '#555d6e',
          600: '#434957',
          700: '#363b47',
          800: '#24262b',
          900: '#17161a',
          950: '#0b0c10',
        },
        cyan: {
          brand: '#66d9ed',
          soft: '#6ec1e4',
        },
        orchid: {
          DEFAULT: '#9440e8',
          soft: '#b77fff',
        },
        ember: {
          DEFAULT: '#ffbc7d',
          hot: '#FF6B2B',
        },
        accent: {
          400: '#66d9ed',
          500: '#6ec1e4',
          600: '#2C49D8',
        },
      },
      boxShadow: {
        glow: '0 0 60px rgba(255, 188, 125, 0.18)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotateX(12deg) rotateY(-18deg)' },
          '50%': { transform: 'translateY(-18px) rotateX(18deg) rotateY(-10deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(12deg)' },
          '50%': { transform: 'translateY(22px) rotate(18deg)' },
        },
        pulseglow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.08)' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        'float-slow': 'float-slow 11s ease-in-out infinite',
        pulseglow: 'pulseglow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
