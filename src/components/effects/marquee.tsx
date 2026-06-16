import { motion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  speed?: number;
  className?: string;
}

export function Marquee({ items, speed = 40, className }: MarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`relative overflow-hidden border-y-[1.5px] border-foreground bg-foreground text-background ${className ?? ""}`}
    >
      <motion.div
        className="flex w-max items-center gap-8 py-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {repeated.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-8 whitespace-nowrap font-mono-tag text-xs uppercase tracking-[0.25em]"
          >
            {item}
            <span aria-hidden>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
