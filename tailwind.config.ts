import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        forest: "#1b4332",
        ink: "#101412",
        flame: "#ff6b00",
        mist: "#f7f4ef",
        blush: "#ffe7f6"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(16, 20, 18, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
