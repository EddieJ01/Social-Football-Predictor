/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/components/**/*.{js,ts,jsx,tsx}", // No spaces after commas!
    "./src/pages/**/*.{js,ts,jsx,tsx}",      // No spaces after commas!
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}