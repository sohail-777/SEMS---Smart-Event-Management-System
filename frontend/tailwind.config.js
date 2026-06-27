/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#070A12",
        surface: "#0E1322",
        panel: "#121A2E",
        cyan: { glow: "#00F5D4" },
        violet: { glow: "#7B2FF7" },
        amber: { glow: "#FFB020" },
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(0,245,212,0.35)",
        glowViolet: "0 0 20px rgba(123,47,247,0.35)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 50% 0%, rgba(0,245,212,0.12), transparent 60%)",
      },
    },
  },
  plugins: [],
};
