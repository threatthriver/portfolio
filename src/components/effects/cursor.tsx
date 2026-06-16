import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 280, damping: 28, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 200, damping: 24, mass: 0.5 });

  const [variant, setVariant] = useState<"default" | "link" | "drag">("default");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    setEnabled(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant("default");
        return;
      }
      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor]'
      );
      const isDrag = target.closest("[data-cursor='drag']");
      if (isDrag) setVariant("drag");
      else if (interactive) setVariant("link");
      else setVariant("default");
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-foreground mix-blend-difference"
        style={{ x, y }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2 border-[1.5px] border-foreground mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          width: variant === "link" ? 48 : variant === "drag" ? 60 : 28,
          height: variant === "link" ? 48 : variant === "drag" ? 60 : 28,
          rotate: variant === "link" ? 45 : 0,
          borderRadius: variant === "drag" ? 9999 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {variant === "drag" && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center font-mono-tag text-[9px] uppercase tracking-widest text-foreground mix-blend-difference"
          >
            ↗
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
