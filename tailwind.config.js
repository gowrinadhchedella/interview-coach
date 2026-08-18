/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        'dark-navy': '#05060A',
        'dark-secondary': '#080B14',
        'dark-tertiary': '#0B1020',
        'dark-card': '#0F1424',
        'dark-elevated': '#131A2E',
      },
    },
  },
  plugins: [],
}
