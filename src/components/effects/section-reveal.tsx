import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface SectionRevealProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function SectionReveal({
  index,
  label,
  title,
  description,
  className,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px -15% 0px" });
  const numericIndex = parseInt(index, 10);

  return (
    <div ref={ref} className={className}>
      <div className="relative border-y-[1.5px] border-foreground py-4">
        <motion.div
          aria-hidden
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.6, ease: [0.83, 0, 0.17, 1] }}
          style={{ transformOrigin: "left" }}
          className="absolute left-0 top-0 h-[1.5px] w-full bg-foreground"
        />
        <motion.div
          aria-hidden
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.6, ease: [0.83, 0, 0.17, 1], delay: 0.1 }}
          style={{ transformOrigin: "left" }}
          className="absolute bottom-0 left-0 h-[1.5px] w-full bg-foreground"
        />

        <div className="flex items-center justify-between">
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -6 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.25em] text-ink-soft"
          >
            § {String(inView ? numericIndex : 0).padStart(2, "0")} / {label}
          </motion.span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 font-display text-2xl font-black tracking-tight sm:text-3xl md:text-5xl"
        >
          {title}
        </motion.h2>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
            className="mt-3 max-w-2xl text-base text-ink-soft"
          >
            {description}
          </motion.p>
        )}
      </div>
    </div>
  );
}
