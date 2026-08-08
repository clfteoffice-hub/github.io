import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#e8f5ee',
          100: '#c8e7d6',
          200: '#a0d4ba',
          300: '#6fbd97',
          400: '#43a679',
          500: '#1f8a5b',
          600: '#0f7249',
          700: '#0a5c3d',
          800: '#07472f',
          900: '#043322',
          DEFAULT: '#054726'
        },
        gold: {
          50: '#fdf7e9',
          100: '#f9ecc8',
          200: '#f3dc99',
          300: '#ecc96a',
          400: '#e6b741',
          500: '#d9a520',
          600: '#b8860b',
          700: '#966b08',
          800: '#6e4f08',
          900: '#4a3607',
          DEFAULT: '#d9a520'
        },
        cream: '#faf7f2'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif']
      },
      boxShadow: {
        soft: '0 4px 20px rgba(5, 71, 38, 0.08)',
        lift: '0 12px 32px rgba(5, 71, 38, 0.14)',
        gold: '0 8px 24px rgba(217, 165, 32, 0.25)'
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem'
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease both',
        'fade-in': 'fadeIn 0.8s ease both',
        float: 'float 6s ease-in-out infinite',
        'slow-zoom': 'slowZoom 20s ease-in-out infinite'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
