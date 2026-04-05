/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space:   '#050510',
        purple:  { DEFAULT: '#7c3aed', light: '#a78bfa', dark: '#4c1d95' },
        cyan:    { DEFAULT: '#06b6d4', light: '#67e8f9', dark: '#0e7490' },
        pink:    { DEFAULT: '#ec4899', light: '#f9a8d4', dark: '#9d174d' },
        glass:   'rgba(255,255,255,0.05)',
      },
      fontFamily: {
        sans:    ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh':
          'radial-gradient(at 40% 20%, #7c3aed33 0px, transparent 50%), radial-gradient(at 80% 0%, #06b6d433 0px, transparent 50%), radial-gradient(at 0% 50%, #ec489933 0px, transparent 50%)',
      },
      animation: {
        'spin-slow':    'spin 20s linear infinite',
        'pulse-slow':   'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'float':        'float 6s ease-in-out infinite',
        'glow':         'glow 2s ease-in-out infinite alternate',
        'text-shimmer': 'text-shimmer 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px #7c3aed66, 0 0 40px #7c3aed33' },
          to:   { boxShadow: '0 0 40px #7c3aedaa, 0 0 80px #7c3aed66' },
        },
        'text-shimmer': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
}
