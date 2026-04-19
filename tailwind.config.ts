import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0f172a",
        surface: "#111827",
        card: "#111b2e",
        border: "#1f2937",
        muted: "#64748b",
        blurple: "#5865f2",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(15, 23, 42, 0.35)",
      },
    },
  },
  plugins: [],
} satisfies Config;
