import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        mist: "#f5f7fb",
        brand: {
          50: "#eef9ff",
          100: "#d8f1ff",
          400: "#42b8fa",
          500: "#159be8",
          600: "#087aca",
        },
        violet: {
          50: "#f4f0ff",
          500: "#7b5cf0",
          600: "#6746db",
        },
        mint: {
          50: "#e9fff8",
          500: "#15b887",
        },
      },
      boxShadow: {
        soft: "0 18px 60px rgba(16, 24, 40, 0.08)",
        glow: "0 16px 42px rgba(21, 155, 232, 0.24)",
      },
    },
  },
  plugins: [],
};

export default config;
