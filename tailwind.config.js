/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfdf9',
          100: '#d0faf0',
          200: '#a4f2e1',
          300: '#6ce4cd',
          400: '#35cdb3',
          500: '#14b89a',
          600: '#0b9380',
          700: '#0c7468',
          800: '#0e5c54',
          900: '#104c46',
          950: '#032b29'
        },
        accent: {
          50: '#fffaeb',
          100: '#fff1c6',
          200: '#ffe088',
          300: '#ffc94a',
          400: '#ffb121',
          500: '#f59507',
          600: '#d96f02',
          700: '#b44d06',
          800: '#923c0d',
          900: '#78330e'
        },
        ink: {
          900: '#0b1220',
          800: '#162033',
          700: '#273349',
          600: '#3a4560',
          500: '#5b6579',
          400: '#8a93a5',
          300: '#bac1cc',
          200: '#dde1e8',
          100: '#eef1f5',
          50: '#f7f9fc'
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Georgia', 'serif']
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        'fade-in': 'fade-in 0.8s ease-out both',
        'slow-zoom': 'slow-zoom 12s ease-out both',
        marquee: 'marquee 30s linear infinite'
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(12, 116, 104, 0.22)',
        card: '0 8px 24px -10px rgba(15, 23, 42, 0.15)'
      }
    }
  },
  plugins: []
};
