/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './index.vite.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          50: '#f4f7fb',
          100: '#e8eef6',
          200: '#cdd9e8',
          300: '#9fb2c9',
          400: '#6d829c',
          500: '#4d627a',
          600: '#38485c',
          700: '#273445',
          800: '#172231',
          900: '#0d1520',
          950: '#070b12',
        },
        glow: {
          cyan: '#22d3ee',
          mint: '#34d399',
          violet: '#a78bfa',
          amber: '#fbbf24',
        },
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.28)',
        glow: '0 0 40px rgba(34,211,238,0.25)',
        'glow-sm': '0 0 20px rgba(34,211,238,0.18)',
      },
      backgroundImage: {
        'mesh-dark':
          'radial-gradient(at 20% 20%, rgba(34,211,238,0.12) 0px, transparent 45%), radial-gradient(at 80% 10%, rgba(167,139,250,0.12) 0px, transparent 40%), radial-gradient(at 50% 80%, rgba(52,211,153,0.10) 0px, transparent 45%)',
        'mesh-light':
          'radial-gradient(at 20% 20%, rgba(14,165,233,0.12) 0px, transparent 45%), radial-gradient(at 80% 10%, rgba(139,92,246,0.10) 0px, transparent 40%), radial-gradient(at 50% 80%, rgba(16,185,129,0.10) 0px, transparent 45%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseDot: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.35)', opacity: '0.55' },
        },
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7.5s ease-in-out infinite 1s',
        pulseDot: 'pulseDot 1.8s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
};
