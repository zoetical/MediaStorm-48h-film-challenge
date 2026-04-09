import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Instrument Serif", "serif"],
      },
      keyframes: {
        "breathing-light": {
          "0%, 100%": {
            borderColor: "rgba(237, 155, 44, 0.3)",
            boxShadow: "0 0 5px rgba(237, 155, 44, 0.1)",
          },
          "50%": {
            borderColor: "rgba(237, 155, 44, 0.8)",
            boxShadow: "0 0 15px rgba(237, 155, 44, 0.4)",
          },
        },
        "breathing-selected": {
          "0%, 100%": {
            borderColor: "rgba(237, 155, 44, 0.5)",
            boxShadow: "0 0 8px rgba(237, 155, 44, 0.3)",
          },
          "50%": {
            borderColor: "rgba(237, 155, 44, 0.9)",
            boxShadow: "0 0 20px rgba(237, 155, 44, 0.6)",
          },
        },
      },
      animation: {
        breathing: "breathing-light 2s ease-in-out infinite",
        "breathing-selected": "breathing-selected 2s ease-in-out infinite",
        "breathing-light": "breathing-light 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
