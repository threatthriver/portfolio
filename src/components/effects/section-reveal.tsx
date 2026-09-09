import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { SectionHeading } from "@/components/sections/section-heading";

interface SectionRevealProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  size?: "section" | "page";
}

export function SectionReveal({
  index,
  label,
  title,
  description,
  className,
  align,
  as,
  size,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const reduceMotion = useReducedMotion();
  const visible = Boolean(reduceMotion || inView);

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <SectionHeading
        index={index}
        label={label}
        title={title}
        description={description}
        align={align}
        as={as}
        size={size}
      />
    </motion.div>
  );
}
