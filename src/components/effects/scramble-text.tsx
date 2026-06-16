import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface ScrambleTextProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  playKey?: string | number;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@$&%";

export function ScrambleText({
  text,
  className,
  speed = 28,
  delay = 0,
  playKey,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(() =>
    text.split("").map(() => " ")
  );
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const target = text.split("");
    const total = target.length;
    const lockedAt: number[] = new Array(total).fill(-1);
    const startTime = performance.now() + delay;

    const tick = (now: number) => {
      if (now < startTime) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / (total * speed));
      for (let i = 0; i < total; i++) {
        if (lockedAt[i] !== -1) continue;
        const charProgress = i / total;
        if (charProgress < progress) {
          lockedAt[i] = now;
        }
      }
      setDisplay((prev) => {
        const next = [...prev];
        for (let i = 0; i < total; i++) {
          if (lockedAt[i] !== -1) {
            next[i] = target[i];
          } else if (target[i] === " ") {
            next[i] = " ";
          } else {
            next[i] = CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }
        return next;
      });
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [text, speed, delay, playKey]);

  return (
    <motion.span
      aria-label={text}
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay / 1000 }}
    >
      {display.map((char, i) => (
        <span key={i} aria-hidden>
          {char}
        </span>
      ))}
    </motion.span>
  );
}
