import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeadingTag = "h1" | "h2" | "h3";

interface SectionHeadingProps {
  index?: string;
  label?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: HeadingTag;
  size?: "section" | "page";
  className?: string;
}

export function SectionHeading({
  title,
  description,
  as = "h1",
  className,
}: SectionHeadingProps) {
  const Heading = as;

  return (
    <div className={cn("mb-8", className)}>
      <Heading className="text-[16px] font-medium leading-[1.5] text-[#21201c]">
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-[16px] leading-[1.65] text-[#63635e]">
          {description}
        </p>
      )}
    </div>
  );
}
