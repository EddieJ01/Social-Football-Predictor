/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",      
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ffffff",
        secondary: "#ffd000",
        background: "#2b2b2b",
        background_hov: "#E8BE00",
        surface: "#202020",
        border: "rgba(255, 255, 255, 0.15)"

      },
      
      boxShadow: {
        custom: '0 8px 24px rgba(100, 100, 100, 0.15)',
        main_card: '0 0 30px 0 rgba(255, 255, 255, 0.15), 0 10px 30px 0 rgba(0, 0, 0, 0.45)'
      }
    },
  },
  plugins: [],
}