import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 border-[1.5px] px-2 py-0.5 font-mono-tag text-[10px] font-medium uppercase tracking-widest transition-colors duration-200",
  {
    variants: {
      variant: {
        default: "border-foreground bg-foreground text-background",
        outline:
          "border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background",
        muted:
          "border-foreground/40 bg-transparent text-ink-soft hover:border-foreground hover:text-foreground",
      },
    },
    defaultVariants: { variant: "outline" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
