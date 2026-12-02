/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Urbanist", "Arial", "Helvetica", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },
      colors: {
        background: "#ffffff",
        foreground: "#16A772",
        primary: "#0077b6",
        secondary: "#132A42",
        accent: "#646D82",
      },
    },
  },
  plugins: [],
};
