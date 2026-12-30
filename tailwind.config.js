/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#121212',
          deep: '#0B0A0A',
          soft: '#1B1918',
          card: '#181515',
          border: '#2D2623',
        },
        maroon: {
          DEFAULT: '#521C27',
          deep: '#381119',
          rich: '#6B2432',
          soft: '#7E2E3E',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E9CE78',
          muted: '#A8892D',
          dim: '#6E5A22',
        },
        saffron: {
          DEFAULT: '#E69B35',
          warm: '#F0B158',
          deep: '#C37C1E',
        },
        ivory: {
          DEFAULT: '#FFF9EF',
          warm: '#F7EFE0',
          muted: '#DCD1BE',
        },
        ink: {
          DEFAULT: '#242424',
          muted: '#5A524C',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        royal: '0 24px 60px -20px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(212, 175, 55, 0.16)',
        gold: '0 10px 30px -10px rgba(212, 175, 55, 0.28)',
        ivory: '0 20px 50px -24px rgba(18, 18, 18, 0.18)',
      },
      backgroundImage: {
        'royal-radial':
          'radial-gradient(ellipse at 50% 0%, rgba(107, 36, 50, 0.45) 0%, rgba(18, 18, 18, 0.96) 62%, #0B0A0A 100%)',
        'gold-sheen':
          'linear-gradient(120deg, #A8892D 0%, #D4AF37 32%, #F0D98A 52%, #D4AF37 72%, #8F7222 100%)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'spin-ultra-slow': 'spin 60s linear infinite',
        'spin-thali': 'spin 44s linear infinite',
        'logo-shine': 'logoShine 4.5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        logoShine: {
          '0%, 60%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(180%) skewX(-20deg)' },
        },
      },
    },
  },
  plugins: [],
};
