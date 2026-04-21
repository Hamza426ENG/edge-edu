import type { Config } from "tailwindcss";

// All tokens below come from the Edge Design System (legacy) Figma file —
// fileKey XxC17rVMEQk0DpbPJ7Brrq. We keep Tailwind's 50-900 naming but map
// the hex values to Edge's authoritative palette so class names stay readable
// while the actual rendered colors match the brand spec exactly.
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Purple — Edge primary. The swatch with the white dot in Figma marks
        // 600 as the default primary, 700 as the deeper emphasis shade.
        brand: {
          50: "#F5F2FC",
          100: "#F4EEFD",
          200: "#E5D9F9",
          300: "#C6AAFC",
          400: "#9B6EE8",
          500: "#914DE8",
          600: "#8139D0",
          700: "#622498",
          800: "#44146C",
          900: "#30114D",
        },
        // Teal — accent. "Use sparingly as an accent, adding vibrancy to the
        // UI without overshadowing primary colors." 600 is primary accent.
        accent: {
          50: "#EEFAF9",
          100: "#DFF6F4",
          200: "#BFEDEA",
          300: "#B0E9E4",
          400: "#8AE2DA",
          500: "#54D5C9",
          600: "#00C0AF",
          700: "#02837C",
          800: "#0C5552",
          900: "#073C3A",
        },
        // Yellow — secondary accent, used for CEU / certification highlights.
        gold: {
          50: "#FEF3DC",
          100: "#FEF2CB",
          200: "#FEE8A9",
          300: "#FDDF8A",
          400: "#FDD78D",
          500: "#FDD35F",
          600: "#FFC200",
          700: "#CD9722",
          800: "#885208",
          900: "#663705",
        },
        // Ink — neutrals. Edge Grey scale is pure (no warm tint) plus the two
        // canonical semantic text values: body #1B1D20 and headings #000000.
        ink: {
          50: "#F7F7F7",
          100: "#EDEDED",
          200: "#DFDFDF",
          300: "#C8C8C8",
          400: "#AFAFAF",
          500: "#7B7B7B",
          600: "#4F4F52",
          700: "#2A2D30",
          800: "#1B1D20",
          900: "#000000",
        },
        // Canonical semantic border color from Edge semantics.
        border: {
          DEFAULT: "#DCDFE3",
          strong: "#C8C8C8",
        },
        success: {
          50: "#E9FDF2",
          100: "#CBF9DF",
          500: "#21B573",
          600: "#168254",
          700: "#136F4B",
          800: "#10563B",
        },
        warning: {
          50: "#FEFAEA",
          100: "#FBEFC4",
          500: "#E79328",
          600: "#C86D21",
          700: "#A24C1B",
          800: "#803B1A",
        },
        danger: {
          50: "#FFF3F4",
          100: "#FFEBEC",
          200: "#FFDEE0",
          500: "#F5767F",
          600: "#F5222D",
          700: "#CC0711",
          800: "#8C1018",
          900: "#64060A",
        },
      },
      fontFamily: {
        // Inter (body) + Inter Tight (display) — Rydon-style type system,
        // mapped onto Edge's purple brand. Loaded via next/font in app/layout.tsx.
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 5vw, 3.75rem)", { lineHeight: "1.08", letterSpacing: "-0.028em" }],
        "display-lg": ["clamp(1.9rem, 3.5vw, 2.6rem)", { lineHeight: "1.12", letterSpacing: "-0.022em" }],
        "display-md": ["clamp(1.45rem, 2.5vw, 1.9rem)", { lineHeight: "1.2", letterSpacing: "-0.018em" }],
      },
      borderRadius: {
        // Rydon-style generous rounding for cards & panels.
        "4xl": "2rem",
      },
      boxShadow: {
        // Shadow tints tuned to the new Edge 700 (#622498) so elevation feels
        // consistent with brand primary.
        soft: "0 1px 2px rgba(27, 29, 32, 0.04), 0 4px 16px rgba(98, 36, 152, 0.06)",
        lift: "0 2px 4px rgba(27, 29, 32, 0.05), 0 12px 32px rgba(98, 36, 152, 0.10)",
        glow: "0 0 0 1px rgba(129, 57, 208, 0.18), 0 8px 24px rgba(129, 57, 208, 0.22)",
      },
      backgroundImage: {
        // Hero wash — purple primary dominates, teal accents added as a
        // subtle glow to echo the teal secondary in the brand.
        "hero-wash":
          "radial-gradient(1100px 520px at 85% -10%, rgba(198, 170, 252, 0.40), transparent 60%), radial-gradient(860px 460px at 5% 15%, rgba(0, 192, 175, 0.12), transparent 55%), linear-gradient(180deg, #FFFFFF 0%, #F5F2FC 100%)",
        "page-wash": "linear-gradient(180deg, #FFFFFF 0%, #F5F2FC 100%)",
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
