/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      // =========================
      // BRAND COLORS (ZABBOT)
      // =========================
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        heritage: "#1A366F", // Deep Logo Navy
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)", // Logo Gold Accent
          foreground: "var(--accent-foreground)",
          light: "var(--bg-accent-light)", // Pale Gold Tint for premium sections
        },
        brand: {
          blue: "var(--secondary-blue)", // Light Logo Blue
          muted: "var(--secondary-text)", // Cool Grey Subtext
          border: "var(--border-subtle)", // Light Border Accent
        },
        soft: "#F7F1E6", // Soft Warm Tint
        xp: "var(--accent)", // XP / Rewards mapped to Gold Accent
        success: "#16A34A",
        error: "#EF4444",
        text: "var(--foreground)",
        muted: "var(--secondary-text)",
      },

      // =========================
      // FONTS
      // =========================
      fontFamily: {
        sans: ["var(--font-poppins)", "Poppins", "ui-sans-serif", "system-ui"],
        heading: ["var(--font-poppins)", "Poppins", "ui-sans-serif", "system-ui"],
        accent: ["var(--font-poppins)", "Poppins", "sans-serif"],
      },

      // =========================
      // RADIUS
      // =========================
      borderRadius: {
        zabbot: "32px",
        button: "16px",
      },

      // =========================
      // SHADOWS (LIGHT UI UPGRADE)
      // =========================
      boxShadow: {
        premium: "0 8px 32px rgba(26, 54, 111, 0.05)",
        strong: "0 20px 60px rgba(26, 54, 111, 0.08)",
        gold: "0 8px 25px rgba(207, 162, 81, 0.25)", // Subtle gold glow for primary CTAs
      },

      // =========================
      // ANIMATIONS
      // =========================
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },

      animation: {
        blink: "blink 1.2s infinite",
        float: "float 6s ease-in-out infinite",
      },
    },

    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1280px",
      },
    },
  },

  plugins: [],
};