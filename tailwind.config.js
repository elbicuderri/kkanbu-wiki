/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F5',
        pinkSoft: '#FFE4EE',
        pinkMid: '#F9B8D0',
        lavender: '#E8D5F5',
        lavenderDeep: '#C9A8E8',
        blueLight: '#D5E8F5',
        bluePastel: '#B5D5F5',
        mint: '#D5F5EF',
        ktext: '#3D2B3D',
        ktextMid: '#7A5A7A',
        ktextLight: '#B59AB5',
        kborder: '#E8D5E8',
        tableLabel: '#F5EEFF',
      },
      fontFamily: {
        gaegu: ['Gaegu', 'cursive'],
        noto: ['"Noto Sans KR"', 'sans-serif'],
      },
      maxWidth: {
        mobile: '430px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(180,130,180,0.12)',
        soft: '0 4px 20px rgba(180,130,180,0.18)',
      },
    },
  },
  plugins: [],
}
