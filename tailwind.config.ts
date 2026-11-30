import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
      },
      colors: {
        tropical: {
          main: "#2A5A3B",
          secondary: "#5B8C5A",
          accent: "#F4B41A",
          background: "#F9F7F1",
        },
      },
    },
  },
  plugins: [],
};

export default config;
