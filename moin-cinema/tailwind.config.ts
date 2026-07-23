import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "cinema-black": "#050505",
        "cinema-charcoal": "#1a1a1a",
        "cinema-dark": "#0d0d0d",
        "cinema-gray": "#2a2a2a",
        "cinema-warm": "#f5f0eb",
        "cinema-offwhite": "#e8e4df",
        "cinema-gold": "#c9a96e",
        "cinema-bronze": "#a0845c",
        "cinema-burn": "#d4622a",
        "cinema-crimson": "#8b1a1a",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        outfit: ["var(--font-outfit)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
