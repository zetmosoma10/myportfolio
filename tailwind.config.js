/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: "#0A0F1C",
          light: "#0E1629",
        },
        accent: {
          blue: "#3B82F6",
          purple: "#8B5CF6",
          cyan: "#06B6D4",
        },
        text: {
          main: "#E2E8F0",
          subtle: "#94A3B8",
        },
      },
    },
  },
  plugins: [],
};
