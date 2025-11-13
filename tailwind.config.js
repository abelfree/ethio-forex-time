export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sydney: '#3B82F6',
        tokyo: '#A855F7',
        london: '#06B6D4',
        newyork: '#10B981',
      },
      animation: {
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide': 'slide 1s ease-in-out infinite',
      },
      keyframes: {
        slide: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(4px)' },
        }
      }
    },
  },
  plugins: [],
}
