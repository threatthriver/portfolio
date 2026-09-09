import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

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
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(() => text.split("").map(() => " "));
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const target = text.split("");
    if (reduceMotion) {
      setDisplay(target);
      return;
    }

    const total = target.length;
    const lockedAt: number[] = new Array(total).fill(-1);
    const startTime = performance.now() + delay;

    const tick = (now: number) => {
      if (now < startTime) {
        frame.current = requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(1, (now - startTime) / (total * speed));
      for (let index = 0; index < total; index += 1) {
        if (lockedAt[index] === -1 && index / total < progress) lockedAt[index] = now;
      }

      setDisplay(
        target.map((character, index) => {
          if (lockedAt[index] !== -1 || character === " ") return character;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
      );

      if (progress < 1) frame.current = requestAnimationFrame(tick);
      else setDisplay(target);
    };

    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [text, speed, delay, playKey, reduceMotion]);

  const characters = reduceMotion ? text.split("") : display;

  return (
    <motion.span
      aria-label={text}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay / 1000 }}
    >
      {characters.map((character, index) => (
        <span key={index} aria-hidden>
          {character}
        </span>
      ))}
    </motion.span>
  );
}
