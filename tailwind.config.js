/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'royal-emerald': '#043927',
        'crisp-ivory': '#FCFBF4',
        'soft-gold': '#D4AF37',
      },
      fontFamily: {
        sans: ['Inter', 'Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

