import type { Config } from "tailwindcss";

/** Design tokens — CONTEXT.md */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          bg: "#0d0d1a",
          card: "#09091a",
          border: "rgba(255, 255, 255, 0.08)",
          fg: "#ececf4",
          surface: "rgba(255, 255, 255, 0.05)",
        },
        primary: {
          DEFAULT: "#7F77DD",
          hover: "#6f66c9",
          muted: "#a39de8",
        },
        doctor: {
          DEFAULT: "#1D9E75",
          light: "#4fd4a5",
        },
        mafia: {
          DEFAULT: "#7F77DD",
          light: "#c4bff5",
        },
        vote: {
          DEFAULT: "#EF9F27",
        },
        danger: {
          DEFAULT: "#DC2626",
        },
        muted: "#8b93a7",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
