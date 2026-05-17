/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#1f2a1d',
        moss: '#336443',
        leaf: '#85AB8B',
        bodygreen: '#4b5b47',
        sand: '#efe4cf',
        cream: '#f7f1e6',
        bark: '#7a5d3a',
        coffee: '#3d2a1c',
        amber: '#c88b3a'
      },
      boxShadow: {
        soft: '0 24px 80px rgba(31, 42, 29, 0.14)',
        lift: '0 16px 40px rgba(31, 42, 29, 0.12)'
      }
    }
  },
  plugins: []
};
