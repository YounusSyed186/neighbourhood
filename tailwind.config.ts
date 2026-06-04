import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px"
      }
    },
    extend: {
      fontFamily: {
        display: ["Archivo Black", "Archivo", "system-ui", "sans-serif"],
        script: ["Caveat", "cursive"],
        body: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        terracotta: "hsl(var(--terracotta))",
        eucalyptus: "hsl(var(--eucalyptus))",
        ochre: "hsl(var(--ochre))",
        jacaranda: "hsl(var(--jacaranda))",
        ink: "hsl(var(--ink))",
        paper: "hsl(var(--paper))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        nv: {
          red: "hsl(var(--nv-red))",
          "red-deep": "hsl(var(--nv-red-deep))",
          "red-soft": "hsl(var(--nv-red-soft))",
          "red-bright": "hsl(var(--nv-red-bright))",
          ink: "hsl(var(--nv-ink))",
          paper: "hsl(var(--nv-paper))",
          cream: "hsl(var(--nv-cream))"
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)"
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        tile: "var(--shadow-tile)",
        lift: "var(--shadow-lift)"
      }
    }
  },
  plugins: [animate]
} satisfies Config;
