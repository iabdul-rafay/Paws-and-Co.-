import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          foreground: "var(--color-primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          foreground: "var(--color-secondary-foreground)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          foreground: "var(--color-accent-foreground)",
        },
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        border: "var(--color-border)",
        muted: {
          DEFAULT: "var(--color-muted)",
          foreground: "var(--color-muted-foreground)",
        },
        danger: {
          DEFAULT: "var(--color-danger)",
          foreground: "var(--color-danger-foreground)",
        },
        success: "var(--color-success)",
        ink: "var(--color-ink)",
      },
      fontFamily: {
        display: ["var(--font-fredoka)", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "12px",
        md: "20px",
        lg: "28px",
        xl: "36px",
      },
      boxShadow: {
        soft: "0 8px 24px rgba(255,138,101,0.14)",
        deep: "0 16px 40px rgba(44,62,80,0.16)",
        glow: "0 0 0 6px rgba(255,138,101,0.12)",
      },
      keyframes: {
        "drift-slow": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(24px)" },
        },
        "drift-slower": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-18px)" },
        },
        "bob": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "tail-wag": {
          "0%, 100%": { transform: "rotate(-8deg)" },
          "50%": { transform: "rotate(14deg)" },
        },
        "radar-pulse": {
          "0%": { transform: "scale(0.6)", opacity: "0.7" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        "pop-in": {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "float-heart": {
          "0%": { transform: "translateY(0) scale(0.6)", opacity: "0" },
          "20%": { opacity: "1" },
          "100%": { transform: "translateY(-40px) scale(1.1)", opacity: "0" },
        },
      },
      animation: {
        "drift-slow": "drift-slow 8s ease-in-out infinite alternate",
        "drift-slower": "drift-slower 11s ease-in-out infinite alternate",
        "bob": "bob 4s ease-in-out infinite",
        "tail-wag": "tail-wag 0.6s ease-in-out infinite",
        "radar-pulse": "radar-pulse 2.4s cubic-bezier(0.2,0.6,0.4,1) infinite",
        "pop-in": "pop-in 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        "float-heart": "float-heart 1.1s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
