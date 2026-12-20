/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#14121c",
        card: "#1d1a29",
        line: "#2d2940",
        lav: "#b4a7d6",
        mint: "#9fd8c3",
        peach: "#f0b9a3",
        rose: "#e5a3bd",
        mist: "#c9c5d9",
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};