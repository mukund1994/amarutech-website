import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: "#0F172A",
          900: "#111827",
          850: "#1E293B",
          800: "#334155"
        },
        cyan: {
          350: "#4DD8FF"
        }
      },
      boxShadow: {
        glow: "0 16px 40px rgba(14, 165, 233, 0.18)",
        soft: "0 18px 55px rgba(15, 23, 42, 0.08)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
