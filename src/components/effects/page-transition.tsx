import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation } from "@tanstack/react-router";

export function PageTransition() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  return (
    <AnimatePresence initial={false} mode="sync">
      <motion.div
        key={location.pathname}
        aria-hidden
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.55, ease: [0.83, 0, 0.17, 1] }}
        style={{ transformOrigin: "top" }}
        className="pointer-events-none fixed inset-0 z-[80] bg-accent"
      />
    </AnimatePresence>
  );
}
