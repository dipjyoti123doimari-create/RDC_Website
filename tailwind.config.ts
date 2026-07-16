import type { Config } from "tailwindcss";

/**
 * Tailwind v3 config.
 *
 * Note: this project uses Tailwind v3 (pure-JS/PostCSS) rather than v4 because
 * the machine's Windows Application Control (WDAC) policy blocks v4's required
 * native `oxide` binary. v3 has no native dependency. See AUDIT_REPORT.md and
 * commit history for context.
 *
 * Semantic colors map to CSS custom properties defined in globals.css, so the
 * light/dark token system and Tailwind utilities share one source of truth.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        "surface-muted": "var(--surface-muted)",
        border: "var(--border)",
        accent: {
          DEFAULT: "var(--accent)",
          contrast: "var(--accent-contrast)",
        },
        concrete: {
          50: "var(--concrete-50)",
          100: "var(--concrete-100)",
          200: "var(--concrete-200)",
          300: "var(--concrete-300)",
          400: "var(--concrete-400)",
          500: "var(--concrete-500)",
          600: "var(--concrete-600)",
          700: "var(--concrete-700)",
          800: "var(--concrete-800)",
          900: "var(--concrete-900)",
          950: "var(--concrete-950)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans-stack)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono-stack)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "var(--content-max)",
      },
    },
  },
  plugins: [],
};

export default config;
