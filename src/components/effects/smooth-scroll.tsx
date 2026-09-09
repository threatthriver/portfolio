import { useEffect, useRef } from "react";
import { cancelFrame, frame, useReducedMotion } from "framer-motion";
import { ReactLenis, type LenisRef } from "lenis/react";

const OPTIONS = {
  autoRaf: false,
  smoothWheel: true,
  syncTouch: false,
  lerp: 0.085,
  wheelMultiplier: 0.9,
  touchMultiplier: 1,
  anchors: true,
} as const;

export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const update = ({ timestamp }: { timestamp: number }) => {
      lenisRef.current?.lenis?.raf(timestamp);
    };

    frame.update(update, true);
    return () => cancelFrame(update);
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return <ReactLenis ref={lenisRef} root options={OPTIONS} />;
}
