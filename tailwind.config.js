/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0C0C0C",
        cardBg: "#161616",
        borderGray: "#2C2C2C",
        accentPurple: "#A855F7",
        accentMagenta: "#EC4899",
        accentOrange: "#F97316",
      },
      fontFamily: {
        kanit: ["Kanit", "sans-serif"],
      },
    },
  },
  plugins: [],
}

