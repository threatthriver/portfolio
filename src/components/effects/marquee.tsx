import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: readonly string[];
  speed?: number;
  className?: string;
}

export function Marquee({ items, speed = 40, className }: MarqueeProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className={cn("overflow-hidden rounded-xl bg-surface border border-foreground/15 px-5 py-4 text-bone", className)}>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {items.map((item) => (
            <span key={item} className="inline-flex items-center gap-3 font-mono-tag text-[10px] uppercase tracking-[0.14em]">
              <span aria-hidden className="text-accent">✦</span> {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden rounded-xl bg-surface border border-foreground/15 py-4 text-bone", className)}>
      <p className="sr-only">{items.join(" · ")}</p>
      <motion.div
        aria-hidden="true"
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="inline-flex items-center gap-7 whitespace-nowrap pl-7 font-mono-tag text-[11px] font-medium uppercase tracking-[0.16em]"
              >
                {item}
                <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
