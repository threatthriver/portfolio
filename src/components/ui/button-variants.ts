import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full border font-mono-tag text-[11px] font-medium uppercase tracking-[0.1em] transition-[transform,box-shadow,background-color,border-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        default:
          "border-accent bg-accent text-bone shadow-[0_8px_24px_hsl(var(--accent)/0.2)] hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:shadow-[0_12px_28px_hsl(var(--ink-deep)/0.18)]",
        secondary:
          "border-signal bg-signal text-signal-foreground hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-bone",
        outline:
          "border-foreground/25 bg-surface/65 text-foreground hover:-translate-y-0.5 hover:border-accent hover:bg-accent-tint",
        ghost:
          "border-transparent bg-transparent text-foreground hover:border-foreground/10 hover:bg-paper",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-11 px-5",
        lg: "h-[3.25rem] px-6",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
);
