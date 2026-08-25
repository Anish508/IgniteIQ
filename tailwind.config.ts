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
        primary: "#031636",
        "primary-container": "#1a2b4c",
        "primary-fixed": "#d8e2ff",
        "primary-fixed-dim": "#b6c6f0",
        "on-primary": "#ffffff",
        "on-primary-container": "#8293ba",
        secondary: "#855300",
        "secondary-container": "#fea619",
        "secondary-fixed": "#ffddb8",
        "secondary-fixed-dim": "#ffb95f",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#684000",
        "on-secondary-fixed-variant": "#653e00",
        tertiary: "#08172a",
        "tertiary-container": "#1e2c3f",
        "tertiary-fixed": "#d5e3fd",
        "tertiary-fixed-dim": "#b9c7e0",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#8593ab",
        surface: "#f7f9fb",
        "surface-bright": "#f7f9fb",
        "surface-dim": "#d8dadc",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f2f4f6",
        "surface-container": "#eceef0",
        "surface-container-high": "#e6e8ea",
        "surface-container-highest": "#e0e3e5",
        "on-surface": "#191c1e",
        "on-surface-variant": "#44474e",
        outline: "#75777f",
        "outline-variant": "#c5c6cf",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        headline: ["var(--font-montserrat)", "sans-serif"],
        display: ["var(--font-montserrat)", "sans-serif"],
      },
      maxWidth: {
        "container-max": "1280px",
      },
      spacing: {
        "margin-mobile": "16px",
        "margin-desktop": "48px",
        "stack-sm": "12px",
        "stack-md": "24px",
        "stack-lg": "48px",
        gutter: "24px",
      },
      boxShadow: {
        nav: "0 4px 12px rgba(26,43,76,0.05)",
        bento: "0 12px 24px rgba(26,43,76,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
