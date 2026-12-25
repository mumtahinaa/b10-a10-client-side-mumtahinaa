/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        bebas: ["Bebas Neue", "sans-serif"],
        pacifico: ["Pacifico", "cursive"],
      },
      colors: {
        brandPurple: "#9B5DE5",
        brandBlue: "#00A8E8",
        surface: "#14141A",
        surfaceCard: "#1E1E26",
      },
      backgroundImage: {
        "footer-img": "url('/assets/RectLight.svg')",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["dark"],
  },
};
