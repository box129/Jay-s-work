/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        geist: ['Inter', 'sans-serif'],
        unbounded: ['Unbounded', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      colors: {
        // Add any custom colors here if needed, but standard palette should suffice for now
      },
    },
  },
  plugins: [],
}
