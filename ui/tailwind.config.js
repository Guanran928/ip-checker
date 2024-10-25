/** @type {import('tailwindcss').Config} */
const { fontFamily } = require('tailwindcss/defaultTheme')

module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    fontFamily: {
      mono: ['"Fira Code"', ...fontFamily.mono,],
    },
    extend: {},
  },
  plugins: [],
};
