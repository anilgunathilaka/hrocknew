import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      colors: {
        ink: "#050107",
        surface: {
          DEFAULT: "#0B0512",
          raised: "#120A1E",
          glass: "rgba(255,255,255,0.04)",
        },
        brand: {
          DEFAULT: "#260041",
          50: "#F3EAFB",
          100: "#E3CCF5",
          200: "#C79AEC",
          300: "#A968E0",
          400: "#8B3FD1",
          500: "#5E1F9E",
          600: "#3F1170",
          700: "#260041",
          800: "#1A002D",
          900: "#0F001A",
        },
        violet: {
          glow: "#8B5CF6",
          soft: "#B794F6",
        },
        electric: {
          DEFAULT: "#4F8CFF",
          soft: "#7DAAFF",
        },
        gold: {
          DEFAULT: "#F5A623",
          soft: "#FBC55A",
          deep: "#E28A0D",
        },
        line: "rgba(255,255,255,0.08)",
        muted: "rgba(237,232,245,0.58)",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        hero: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3.25rem, 8vw, 7.5rem)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.5rem, 5.5vw, 5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 3.8vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.5rem, 2.5vw, 2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        card: "20px",
        pill: "999px",
      },
      spacing: {
        section: "clamp(6rem, 12vw, 10rem)",
      },
      maxWidth: {
        container: "1320px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px -20px rgba(139,63,209,0.45)",
        card: "0 1px 0 0 rgba(255,255,255,0.05) inset, 0 20px 50px -30px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "grid-fade": "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,63,209,0.22), rgba(5,1,7,0))",
        "hero-mesh":
          "radial-gradient(ellipse 90% 70% at 70% 40%, rgba(94,31,158,0.45), transparent 55%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(79,140,255,0.18), transparent 50%), radial-gradient(ellipse 50% 40% at 85% 85%, rgba(245,166,35,0.12), transparent 45%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(2%, -3%) scale(1.04)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "fade-up": "fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        drift: "drift 18s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
