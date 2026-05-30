import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F0F4FA',
          100: '#D9E2F1',
          200: '#C1D0E6',
          300: '#A0B6D4',
          400: '#7A96C0',
          500: '#3D5A8A',
          700: '#1E3A6F',
          900: '#0F1F3D',
        },
        amber: {
          100: '#FBF1DA',
          500: '#E8A930',
        },
        success: {
          500: '#16A34A',
        },
        error: {
          500: '#DC2626',
        },
        info: {
          500: '#0EA5E9',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['32px', { lineHeight: '40px', fontWeight: '700', letterSpacing: '-0.02em' }],
        'display-lg': ['40px', { lineHeight: '48px', fontWeight: '700', letterSpacing: '-0.02em' }],
        h1: ['26px', { lineHeight: '34px', fontWeight: '700', letterSpacing: '-0.015em' }],
        h2: ['22px', { lineHeight: '30px', fontWeight: '600', letterSpacing: '-0.01em' }],
        h3: ['18px', { lineHeight: '26px', fontWeight: '600', letterSpacing: 'normal' }],
        lead: ['17px', { lineHeight: '27px', fontWeight: '400', letterSpacing: 'normal' }],
        body: ['16px', { lineHeight: '26px', fontWeight: '400', letterSpacing: 'normal' }],
        small: ['14px', { lineHeight: '22px', fontWeight: '400', letterSpacing: 'normal' }],
        tiny: ['12px', { lineHeight: '18px', fontWeight: '500', letterSpacing: '0.02em' }],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 12px 0 rgba(0,0,0,0.08), 0 2px 4px -2px rgba(0,0,0,0.06)',
        'card-lg': '0 4px 16px 0 rgba(0,0,0,0.08), 0 2px 4px -2px rgba(0,0,0,0.04)',
      },
      maxWidth: {
        '7xl': '1280px',
      },
      screens: {
        sm: '375px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
