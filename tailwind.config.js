/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#04070D',
          900: '#070C16',
          800: '#0B1220',
          700: '#111A2C',
          600: '#182338',
        },
        cyan: {
          400: '#4DE8F4',
          500: '#22D3EE',
          600: '#0FB8D4',
        },
        azure: {
          400: '#5B9CF6',
          500: '#3B82F6',
          600: '#2563EB',
        },
        mist: {
          100: '#F3F6FC',
          300: '#C4CEDE',
          400: '#96A3BA',
          500: '#6D7A93',
          600: '#4A5568',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(circle at 50% 0%, rgba(34,211,238,0.16), transparent 60%)',
        'aurora':
          'radial-gradient(60% 50% at 20% 20%, rgba(59,130,246,0.35), transparent 60%), radial-gradient(50% 40% at 80% 10%, rgba(34,211,238,0.25), transparent 60%), radial-gradient(60% 60% at 50% 100%, rgba(99,102,241,0.18), transparent 60%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 8px 40px -8px rgba(34,211,238,0.25)',
        'glow-lg': '0 0 0 1px rgba(255,255,255,0.06), 0 24px 80px -16px rgba(34,211,238,0.35)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 12s ease-in-out infinite',
        'spin-slow': 'spin 24s linear infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
