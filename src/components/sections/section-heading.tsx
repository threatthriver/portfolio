import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "border-y-[1.5px] border-foreground py-4",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "font-mono-tag text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground",
          align === "center" && "justify-center"
        )}
      >
        § {index} / {label}
      </div>
      <h2 className="mt-3 font-display text-3xl font-black tracking-tight md:text-5xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 max-w-2xl text-base text-muted-foreground",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
