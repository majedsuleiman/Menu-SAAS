/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary — Deep Emerald
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22'
        },
        // Secondary — Warm Amber / Soft Gold
        amber: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f'
        },
        // Background — warm off-white / soft neutral
        cream: {
          50: '#fdfcf9',
          100: '#faf8f3',
          200: '#f4f1e8',
          300: '#ebe6d7'
        },
        // Dark — deep charcoal / dark green
        ink: {
          50: '#f6f7f7',
          100: '#e3e6e5',
          200: '#c7ccca',
          300: '#a0a8a5',
          400: '#727b78',
          500: '#5a6360',
          600: '#464e4c',
          700: '#3a403e',
          800: '#232827',
          900: '#141817',
          950: '#0b0e0d'
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          'IBM Plex Sans Arabic',
          'Noto Sans Arabic',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'sans-serif'
        ],
        display: [
          'Inter',
          'IBM Plex Sans Arabic',
          'Noto Sans Arabic',
          'ui-sans-serif',
          'system-ui',
          'sans-serif'
        ]
      },
      boxShadow: {
        'soft': '0 1px 2px rgba(15, 23, 21, 0.04), 0 4px 12px rgba(15, 23, 21, 0.04)',
        'soft-md': '0 2px 4px rgba(15, 23, 21, 0.04), 0 12px 32px rgba(15, 23, 21, 0.06)',
        'soft-lg': '0 8px 24px rgba(15, 23, 21, 0.06), 0 24px 48px rgba(15, 23, 21, 0.08)',
        'glow': '0 0 0 1px rgba(16, 185, 129, 0.12), 0 8px 24px rgba(16, 185, 129, 0.16)'
      },
      borderRadius: {
        'xl2': '1.25rem'
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(ellipse at top, rgba(16, 185, 129, 0.08), transparent 60%)',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(16, 185, 129, 0.14), transparent 60%)'
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0, transform: 'translateY(6px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        'fade-in-slow': {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out both',
        'fade-in-slow': 'fade-in-slow 0.7s ease-out both',
        'shimmer': 'shimmer 1.6s linear infinite'
      }
    }
  },
  plugins: []
};
