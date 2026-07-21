import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand blues (extracted from the rebuilt EMI app prototype)
        brand: {
          50: '#F0F5FC',
          100: '#EAF0FA',
          200: '#CEDDEE',
          400: '#4C93EF',
          600: '#1466D6', // primary action
          700: '#125bbd',
          900: '#0E4EA8', // deep brand
        },
        ink: {
          900: '#131A21',
          800: '#1B242C',
          700: '#232E38',
        },
        muted: {
          600: '#5A6672',
          400: '#8A97A4',
        },
        surface: {
          DEFAULT: '#ECEFF3',
          soft: '#EFF3F7',
          page: '#F7F9FB',
        },
        line: '#DDE2E8',
        success: '#17A673',
        amber: '#E7A614',
        danger: '#E5484D',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        card: '0 1px 3px rgba(19,26,33,0.06), 0 8px 24px rgba(19,26,33,0.06)',
        lift: '0 12px 40px rgba(14,78,168,0.14)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
} satisfies Config
