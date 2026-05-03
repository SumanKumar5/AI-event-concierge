/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["DM Sans", "sans-serif"],
      },
      colors: {
        navy: {
          950: "#030712",
          900: "#0a0f1e",
          800: "#0f1729",
          700: "#162035",
        },
        gold: {
          400: "#f59e0b",
          500: "#d97706",
          600: "#b45309",
        },
      },
    },
  },
  plugins: [],
};
