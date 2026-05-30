/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0d12",
        midnight: "#0f1723",
        slateblue: "#16202f",
        mist: "#9cb3d1",
        glow: "#60a5fa",
        cyanflare: "#22d3ee",
        mint: "#34d399",
        rosegold: "#fb7185",
      },
      boxShadow: {
        panel: "0 20px 60px rgba(0, 0, 0, 0.38)",
        glow: "0 0 0 1px rgba(96, 165, 250, 0.25), 0 20px 60px rgba(34, 211, 238, 0.12)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        reveal: "reveal 700ms ease-out both",
        pulseRing: "pulseRing 1.8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        reveal: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.98)", opacity: "0.7" },
          "70%": { transform: "scale(1.03)", opacity: "1" },
          "100%": { transform: "scale(0.98)", opacity: "0.7" },
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['"Manrope"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
