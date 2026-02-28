/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0a0e17',
          secondary: '#121827',
          card: '#151c2c',
          'card-hover': '#1a2332',
        },
        accent: {
          DEFAULT: '#22d3ee',
          hover: '#67e8f9',
          muted: 'rgba(34, 211, 238, 0.15)',
        },
        border: {
          DEFAULT: '#1e2a3d',
          hover: '#2d3d52',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34, 211, 238, 0.08), transparent)',
        'gradient-hero': 'linear-gradient(135deg, #22d3ee, #a78bfa, #f472b6)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(34, 211, 238, 0.15)',
        'card-hover': '0 20px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(34, 211, 238, 0.08)',
      },
    },
  },
  plugins: [],
}
