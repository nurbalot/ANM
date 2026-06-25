import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "Manrope",
          "Onest",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "\"Segoe UI\"",
          "sans-serif"
        ],
        display: [
          "Manrope",
          "\"Inter Tight\"",
          "Inter",
          "Onest",
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ]
      },
      colors: {
        bg: "var(--color-bg)",
        "bg-soft": "var(--color-bg-soft)",
        "bg-elevated": "var(--color-bg-elevated)",
        surface: "var(--color-surface)",
        "surface-strong": "var(--color-surface-strong)",
        "surface-hover": "var(--color-surface-hover)",
        border: "var(--color-border)",
        "border-strong": "var(--color-border-strong)",
        text: "var(--color-text)",
        "text-muted": "var(--color-text-muted)",
        "text-soft": "var(--color-text-soft)",
        blue: "var(--color-blue)",
        "blue-soft": "var(--color-blue-soft)",
        pink: "var(--color-pink)",
        "pink-strong": "var(--color-pink-strong)",
        purple: "var(--color-purple)",
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        error: "var(--color-error)",
        ink: "var(--color-text)",
        paper: "var(--color-bg)",
        cream: "var(--color-bg-elevated)",
        coral: "var(--color-pink-strong)",
        teal: "var(--color-blue)",
        plum: "var(--color-purple)",
        lemon: "var(--color-warning)"
      },
      boxShadow: {
        "glow-blue": "var(--shadow-glow-blue)",
        "glow-pink": "var(--shadow-glow-pink)",
        card: "var(--shadow-card)",
        crisp: "var(--shadow-card)"
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        pill: "var(--radius-pill)"
      },
      backgroundImage: {
        "gradient-primary": "var(--gradient-primary)",
        "gradient-secondary": "var(--gradient-secondary)",
        "gradient-cold": "var(--gradient-cold)"
      }
    }
  },
  plugins: []
};

export default config;
