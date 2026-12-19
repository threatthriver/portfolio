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

/* JETT-style masthead: bracketed label row, giant condensed title, short lead. */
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
  const page = size === "page";

  return (
    <div className={cn("relative", align === "center" && "text-center", className)}>
      <div className="flex items-center justify-between border-b border-foreground/20 pb-4 font-mono-tag text-[11px] uppercase tracking-[0.16em] text-ink-faint">
        <span>[ {label} ]</span>
        <span>{index}</span>
      </div>

      <Heading
        className={cn(
          "mt-8 font-display [&_.font-serif-accent]:normal-case",
          page
            ? "text-[clamp(4rem,15vw,14rem)] leading-[0.8]"
            : "text-[clamp(3rem,9vw,8rem)] leading-[0.82]"
        )}
      >
        {title}
      </Heading>

      {description && (
        <p
          className={cn(
            "mt-8 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg",
            align === "center" ? "mx-auto" : "md:ml-auto md:text-right"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
