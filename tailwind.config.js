/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141414',
        paper: '#f4f2ee',
        signature: '#E4572E',
        ash: '#dedbd5',
      },
      fontFamily: {
        sans: ['Inter', 'Space Grotesk', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '-0.045em',
      },
      boxShadow: {
        editorial: '0 18px 45px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}
