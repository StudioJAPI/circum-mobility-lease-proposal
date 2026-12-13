/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1426',
        navy: '#13254A',
        blue: { DEFAULT: '#2453D6', soft: '#DCE5FA', deep: '#1A3FA8' },
        paper: '#F4F2ED',
        line: '#D9D6CE',
        mute: '#5D6473',
        lilac: { DEFAULT: '#A489FD', soft: '#ECE6FD' },
        zest: '#F8FF63',
        coal: '#0A0A0A',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['BlackMango', '"DM Sans"', 'sans-serif'],
      },
      maxWidth: { page: '1240px' },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
}
