import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        default:
          "border-accent bg-accent text-primary-foreground hover:border-accent-soft hover:bg-accent-soft",
        secondary:
          "border-border bg-paper text-foreground hover:border-foreground/30 hover:bg-sand",
        outline:
          "border-border bg-surface text-foreground hover:border-accent hover:text-accent",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-paper",
      },
      size: {
        sm: "h-9 px-3.5",
        md: "h-10 px-4",
        lg: "h-11 px-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
);
