/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      backdropBlur: { xs: '2px' },
      animation: { 'pulse-glass': 'pulse-glass 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }
    },
  },
  plugins: [require('tailwindcss-animate')],
}
