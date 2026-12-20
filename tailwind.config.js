/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],

  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#123B70',       // Primary: Navy Blue
          'navy-dark': '#0B2548',// Deep Navy for contrast / footers
          sky: '#65B9E8',        // Secondary: Sky Blue
          green: '#18864B',      // Accent: Professional Green
          'green-dark': '#136D3C',
          yellow: '#FFC928',     // Highlight: Warm Yellow (100 Days Warranty)
          'yellow-dark': '#E6B215',
          light: '#F3F8FC',      // Light background tint
          charcoal: '#1E293B',   // Primary body dark text
        },
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },

      boxShadow: {
        soft: '0 8px 30px -10px rgba(18, 59, 112, 0.16)',
        card: '0 4px 20px -6px rgba(18, 59, 112, 0.12)',
        elevated: '0 18px 40px -12px rgba(18, 59, 112, 0.22)',
        badge: '0 6px 18px -4px rgba(255, 201, 40, 0.55)',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '100%': { transform: 'scale(1.55)', opacity: '0' },
        },
      },

      animation: {
        float: 'float 4.5s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2s ease-out infinite',
      },
    },
  },

  plugins: [],
}
