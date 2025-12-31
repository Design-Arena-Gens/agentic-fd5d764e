import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f2fbff",
          100: "#d7f1ff",
          200: "#b0e4ff",
          300: "#78d1ff",
          400: "#38b4ff",
          500: "#0b93ff",
          600: "#0075f3",
          700: "#005bd0",
          800: "#0349a6",
          900: "#063f85"
        },
        solar: {
          50: "#fff9ed",
          100: "#ffefc6",
          200: "#ffe290",
          300: "#ffd055",
          400: "#ffbc24",
          500: "#f79d00",
          600: "#d57400",
          700: "#aa4d02",
          800: "#893c07",
          900: "#71310b"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif"]
      },
      boxShadow: {
        card: "0 20px 40px -24px rgba(8, 47, 73, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
