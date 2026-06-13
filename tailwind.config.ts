import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f4fa",
          100: "#dbe5f3",
          200: "#bccde8",
          300: "#8fabd6",
          400: "#5b82bf",
          500: "#3a63a8",
          600: "#2c4d8d",
          700: "#263e72",
          800: "#23355f",
          900: "#1b2745",
          950: "#101830"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      }
    }
  },
  plugins: []
};
export default config;
