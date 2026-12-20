/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#06402B",
        accent: "#E67E22",
        background: "#FAF9F6",
      },
    },
  },
  plugins: [],
};
