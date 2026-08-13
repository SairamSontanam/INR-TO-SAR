import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F0E0B",
          soft: "#17150F",
        },
        paper: {
          DEFAULT: "#F6F4EE",
          soft: "#FFFFFF",
        },
        gold: {
          DEFAULT: "#C6A15B",
          bright: "#E0BE7F",
          deep: "#8C6D34",
        },
        border: {
          dark: "#2A2618",
          light: "#E4DFD1",
        },
        rise: "#5FAE7C",
        fall: "#D66B63",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
