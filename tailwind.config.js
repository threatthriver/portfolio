/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        surface: "hsl(var(--surface))",
        bone: "hsl(var(--bone))",
        paper: "hsl(var(--paper))",
        sand: "hsl(var(--sand))",
        taupe: "hsl(var(--taupe))",
        clay: "hsl(var(--clay))",
        signal: {
          DEFAULT: "hsl(var(--signal))",
          foreground: "hsl(var(--signal-ink))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          soft: "hsl(var(--accent-soft))",
          tint: "hsl(var(--accent-tint))",
        },
        "ink-soft": "hsl(var(--ink-soft))",
        "ink-faint": "hsl(var(--ink-faint))",
        "ink-deep": "hsl(var(--ink-deep))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 0.25rem)",
        sm: "calc(var(--radius) - 0.5rem)",
      },
      boxShadow: {
        float: "0 18px 60px hsl(var(--ink-deep) / 0.1)",
      },
    },
  },
  plugins: [],
};
