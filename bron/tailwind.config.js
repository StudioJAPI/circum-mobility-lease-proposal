/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Circum Mobility Lease (uit logo en website)
        blue: { DEFAULT: '#3333FF', deep: '#2020D8', sky: '#30A9FF', soft: '#E6E7FF' },
        sun: { DEFAULT: '#FFCE59', soft: '#FFE3A1' },
        paper: '#F8F8F8',
        ink: '#181818',
        line: '#E4E4E4',
        mute: '#5F6270',
        // Studio JAPI (accent)
        lilac: '#A489FD',
        zest: '#F8FF63',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '1200px' },
      borderRadius: { xl2: '22px' },
    },
  },
  plugins: [],
}
