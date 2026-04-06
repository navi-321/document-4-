/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0F1115',
        'midnight-elevated': '#151821',
        'midnight-deep': '#0A0C0F',
        surface: '#1A1D24',
        'surface-raised': '#21252E',
        'surface-hover': '#282C36',
        coral: {
          DEFAULT: '#FF6B5B',
          dim: 'rgba(255, 107, 91, 0.12)',
          glow: 'rgba(255, 107, 91, 0.25)',
          light: '#FF8A7D',
          dark: '#E55A4C',
        },
        indigo: {
          DEFAULT: '#6366F1',
          dim: 'rgba(99, 102, 241, 0.12)',
          glow: 'rgba(99, 102, 241, 0.25)',
        },
        amber: {
          DEFAULT: '#F59E0B',
          dim: 'rgba(245, 158, 11, 0.12)',
        },
        slate: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
        muted: '#64748B',
        'muted-light': '#94A3B8',
        'muted-dark': '#475569',
        border: 'rgba(148, 163, 184, 0.15)',
        'border-hover': 'rgba(148, 163, 184, 0.25)',
        'border-strong': 'rgba(148, 163, 184, 0.35)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        '10xl': ['10rem', { lineHeight: '1' }],
        '11xl': ['12rem', { lineHeight: '1' }],
      },
      borderRadius: {
        'sm': '6px',
        'DEFAULT': '10px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 40s linear infinite',
        'status-pulse': 'statusPulse 2.5s ease-in-out infinite',
        'coral-pulse': 'coralPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      gridTemplateColumns: {
        'bento': 'repeat(12, 1fr)',
      },
      boxShadow: {
        'glow-coral': '0 0 40px rgba(255, 107, 91, 0.15)',
        'glow-indigo': '0 0 40px rgba(99, 102, 241, 0.15)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.25)',
        'card-hover': '0 8px 40px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};