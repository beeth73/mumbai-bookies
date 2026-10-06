/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAF8F5",
        ink: "#0F0F11",
        tintinOrange: "#FF5722",
      },
      fontFamily: {
        serif: ["Newsreader", "Georgia", "serif"],
        mono: ["Space Mono", "Courier Prime", "monospace"],
      },
      boxShadow: {
        'comic': '4px 4px 0px 0px #0F0F11',
        'comic-lg': '6px 6px 0px 0px #0F0F11',
      }
    },
  },
  plugins: [],
}