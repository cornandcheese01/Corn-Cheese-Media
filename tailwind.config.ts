import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Corn & Cheese brand palette — taken from the logo.
        white: "#FFFFFF",
        ink: "#0A0A0A",
        brand: {
          DEFAULT: "#1677FF",
          soft: "#0B1A33",
        },
        offwhite: "#0F1115",
        grey: "#A3AAB5",
        line: "#252932",
        // The Corn/Cheese concept split, reserved for the two words when they
        // are specifically called out as the brand's two halves (Who We Are's
        // Corn/Cheese explainer). Distinct from `brand`, which stays the
        // site's one general accent/interactive colour everywhere else.
        corn: "#4FADFF",
        cheese: "#3B74EA",
      },
      fontFamily: {
        display: ["var(--font-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        grotesk: ["var(--font-grotesk)", "system-ui", "sans-serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.035em",
      },
      transitionTimingFunction: {
        // The single easing curve the whole site animates on.
        brand: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      maxWidth: {
        editorial: "1600px",
      },
    },
  },
  plugins: [],
};

export default config;
