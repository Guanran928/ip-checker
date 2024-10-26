/** @type {import('tailwindcss').Config} */
const { fontFamily } = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{html,js}", "./index.html"],
  theme: {
    fontFamily: {
      mono: ['"Fira Code"', ...fontFamily.mono],
    },
    extend: {},
  },
  plugins: [],
};
