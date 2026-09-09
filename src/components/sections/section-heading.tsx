import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeadingTag = "h1" | "h2" | "h3";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: HeadingTag;
  size?: "section" | "page";
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
  as = "h2",
  size = "section",
  className,
}: SectionHeadingProps) {
  const Heading = as;

  return (
    <div
      className={cn(
        "relative border-t border-foreground/20 pt-5",
        align === "center" && "text-center",
        className
      )}
    >
      <div
        className={cn(
          "grid gap-5 md:grid-cols-12 md:gap-7",
          align === "center" && "block"
        )}
      >
        <div className={cn("md:col-span-3", align === "center" && "mb-5")}>
          <span className="eyebrow">
            {index} · {label}
          </span>
        </div>
        <div className={cn("md:col-span-9", align === "center" && "mx-auto")}>
          <Heading
            className={cn(
              "text-balance font-display font-semibold leading-[0.96] tracking-[-0.065em]",
              size === "page"
                ? "text-[clamp(3.4rem,9vw,7.5rem)]"
                : "text-[clamp(2.5rem,6vw,5.25rem)]"
            )}
          >
            {title}
          </Heading>
          {description && (
            <p
              className={cn(
                "mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg",
                align === "center" && "mx-auto"
              )}
            >
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
