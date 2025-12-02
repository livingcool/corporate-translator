/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Slate/Zinc palette is built into Tailwind
        // We're explicitly using slate as the primary palette
      },
    },
  },
  plugins: [],
}
