/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],

  theme: {
    extend: {
      colors: {
        brand: {
          green: '#087A35',   // Dark Green
          navy: '#092B55',    // Navy Blue
          lime: '#55B52F',    // Bright Green
          light: '#F2FAF1',   // Light Green background
        },
      },

      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },

      boxShadow: {
        soft: '0 10px 30px -10px rgba(9, 43, 85, 0.25)',
        glow: '0 0 0 6px rgba(85, 181, 47, 0.25)',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },

      animation: {
        float: 'float 4s ease-in-out infinite',
        'pulse-ring': 'pulseRing 1.8s ease-out infinite',
      },
    },
  },

  plugins: [],
}