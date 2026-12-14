import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050816",
        navy: "#0a0f24",
        violet2: "#7c3aed",
        cyan2: "#06b6d4"
      },
      fontFamily: { sans: ["Inter", "ui-sans-system", "system-ui", "sans-serif"] },
      boxShadow: {
        glass: "0 20px 60px rgba(0,0,0,.35)",
        glow: "0 0 40px rgba(124,58,237,.35)"
      },
      borderRadius: { "4xl": "2rem" }
    }
  },
  plugins: []
};
export default config;
