import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface CountUpProps {
  to: number;
  duration?: number;
  className?: string;
  format?: (n: number) => string;
}

export function CountUp({
  to,
  duration = 1200,
  className,
  format = (n) => n.toString(),
}: CountUpProps) {
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(reduceMotion ? to : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (reduceMotion) {
      setValue(to);
      return;
    }

    const element = ref.current;
    if (!element) return;
    started.current = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;

        started.current = true;
        const start = performance.now();
        const animate = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.floor(eased * to));
          if (progress < 1) frame.current = requestAnimationFrame(animate);
          else setValue(to);
        };
        frame.current = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [to, duration, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}
