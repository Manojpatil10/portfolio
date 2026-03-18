/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",      // ← .ts and .tsx (not .js/.jsx)
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8750f7',
        dark1: '#0f0715',
        dark2: '#050709',
        dark3: '#15091d',
        dark4: '#2a1454',
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        russo: ['Russo One', 'sans-serif'],
      },
    },
  },
  plugins: [],
}