/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        '8xl': '88rem',   // 1408px
        '9xl': '96rem',   // 1536px 
        '10xl': '120rem', // 1920px
      },
      screens: {
        '3xl': '1600px',
        '4xl': '1920px',
        '5xl': '2200px',
      }
    },
  },
  plugins: [],
}

