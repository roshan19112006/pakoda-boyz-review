import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        google: {
          blue: "#1a73e8",
          blueHover: "#1557b0",
          yellow: "#fbbc04",
          red: "#ea4335",
          green: "#34a853",
          surface: "#202124",
          surfaceLight: "#ffffff",
          borderDark: "#3c4043",
          borderLight: "#dadce0",
          textDark: "#e8eaed",
          textMutedDark: "#9aa0a6",
          textLight: "#202124",
          textMutedLight: "#5f6368",
        },
        biryani: {
          primary: "#f59e0b",
          primaryHover: "#d97706",
          accent: "#ef4444",
          spicy: "#b91c1c",
          darkBg: "#0f172a",
          cardDark: "#1e293b",
        }
      },
      boxShadow: {
        'google': '0 1px 3px rgba(60,64,67, 0.3), 0 4px 8px 3px rgba(60,64,67, 0.15)',
        'google-hover': '0 2px 6px rgba(60,64,67, 0.3), 0 8px 12px 6px rgba(60,64,67, 0.15)',
        'google-card': '0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)',
        'glow-gold': '0 0 25px -5px rgba(251, 188, 4, 0.35)',
      },
      fontFamily: {
        sans: ['"Google Sans"', 'Roboto', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
export default config;
