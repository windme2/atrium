"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Subtle 2px architectural progress hairline along the bottom edge of the header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  return (
    <motion.span
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-oak/75"
    />
  );
}
