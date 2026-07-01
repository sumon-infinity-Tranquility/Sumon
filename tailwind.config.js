/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Warm charcoal + amber identity
        ink: {
          950: '#08080B',
          900: '#0B0B10',
          850: '#101017',
          800: '#15151E',
          700: '#1E1E29',
          600: '#2A2A38',
        },
        cream: {
          50: '#F7F5F0',
          100: '#EDEAE2',
          200: '#D8D3C6',
        },
        amber: {
          DEFAULT: '#F5A623',
          soft: '#FFC15E',
          deep: '#E8890B',
        },
        coral: '#FF6B4A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(245, 166, 35, 0.45)',
        card: '0 20px 50px -20px rgba(0, 0, 0, 0.6)',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to bottom, transparent, var(--tw-gradient-stops))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        blink: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        blink: 'blink 1.4s infinite',
      },
    },
  },
  plugins: [],
}
