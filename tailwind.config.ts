import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "cursive"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        cream: {
          50: "#FDF8F0",
          100: "#FAF1E1",
          200: "#F4E2C3",
          300: "#EBCEA0",
        },
        honey: {
          400: "#E8B872",
          500: "#D69A4D",
          600: "#B87A33",
        },
        terracotta: {
          400: "#D97757",
          500: "#C45A3D",
          600: "#A0432A",
        },
        cocoa: {
          700: "#6B3F2A",
          800: "#4A2A1C",
          900: "#2E1810",
        },
        rose: {
          200: "#F5D5C4",
          300: "#EDB69B",
        },
      },
    },
  },
  plugins: [],
};

export default config;
