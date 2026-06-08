import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Background
        bg: {
          primary: "#0A0A0F",
          secondary: "#12121A",
          surface: "#1A1A24",
          elevated: "#22222E",
        },
        // Text
        text: {
          primary: "#F5F5F7",
          secondary: "#A0A0B0",
          muted: "#6B6B7B",
          inverse: "#0A0A0F",
        },
        // Accent
        accent: {
          gold: "#C9A84C",
          violet: "#7C5CBF",
          aurora: "#5B8DEF",
          teal: "#4DB6AC",
        },
        // Border
        border: {
          subtle: "rgba(255,255,255,0.06)",
          default: "rgba(255,255,255,0.1)",
          hover: "rgba(255,255,255,0.15)",
        },
        // Status
        success: "#4CAF50",
        warning: "#FF9800",
        error: "#F44336",
        info: "#2196F3",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      fontSize: {
        "display-xl": ["4rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["3rem", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        "display-md": ["2.25rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "heading-xl": ["1.75rem", { lineHeight: "1.3" }],
        "heading-lg": ["1.5rem", { lineHeight: "1.35" }],
        "heading-md": ["1.25rem", { lineHeight: "1.4" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        "body-md": ["1rem", { lineHeight: "1.6" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5" }],
        "caption": ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.02em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      borderRadius: {
        "xl": "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        "glow-gold": "0 0 20px rgba(201, 168, 76, 0.15)",
        "glow-violet": "0 0 20px rgba(124, 92, 191, 0.15)",
        "glow-aurora": "0 0 20px rgba(91, 141, 239, 0.15)",
        "card": "0 4px 24px rgba(0, 0, 0, 0.3)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.4)",
        "elevated": "0 12px 48px rgba(0, 0, 0, 0.5)",
      },
      backgroundImage: {
        "gradient-aurora": "linear-gradient(135deg, #C9A84C 0%, #7C5CBF 50%, #5B8DEF 100%)",
        "gradient-gold": "linear-gradient(135deg, #C9A84C 0%, #E8D5A3 100%)",
        "gradient-violet": "linear-gradient(135deg, #7C5CBF 0%, #A78BFA 100%)",
        "gradient-surface": "linear-gradient(180deg, #1A1A24 0%, #12121A 100%)",
        "gradient-radial": "radial-gradient(ellipse at center, var(--tw-gradient-stops))",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "fade-up": "fadeUp 0.6s ease-out",
        "slide-in": "slideIn 0.4s ease-out",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-10px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(201, 168, 76, 0.2)" },
          "100%": { boxShadow: "0 0 20px rgba(201, 168, 76, 0.4)" },
        },
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
      },
      transitionTimingFunction: {
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
        "bounce-soft": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
