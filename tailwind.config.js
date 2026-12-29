/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#591D2B',
          light: '#74283A',
          dark: '#441420',
        },
        burgundy: {
          DEFAULT: '#3A111D',
          deep: '#240911',
        },
        gold: {
          DEFAULT: '#C9A45C',
          antique: '#D6B56D',
          muted: '#A88746',
          soft: '#E8D5A8',
        },
        ivory: {
          DEFAULT: '#FFF8EC',
          warm: '#F8EFE0',
        },
        sandalwood: {
          DEFAULT: '#E9DDC9',
          deep: '#D8C7AB',
        },
        umber: {
          DEFAULT: '#34231F',
          soft: '#5C443E',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cinzel"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        temple: '0 24px 60px -18px rgba(58, 17, 29, 0.25)',
        goldGlow: '0 10px 30px -10px rgba(201, 164, 92, 0.45)',
        card: '0 14px 40px -14px rgba(52, 35, 31, 0.14)',
      },
      backgroundImage: {
        'royal-gradient':
          'linear-gradient(135deg, #240911 0%, #3A111D 45%, #591D2B 100%)',
        'gold-foil':
          'linear-gradient(135deg, #B99143 0%, #D6B56D 45%, #F0D99B 65%, #C9A45C 100%)',
      },
    },
  },
  plugins: [],
};
