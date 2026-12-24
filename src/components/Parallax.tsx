"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Drifts its children slowly against the scroll. Put it inside a positioned,
 * overflow-hidden frame; the extra scale keeps the frame filled at both extremes.
 */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <motion.div
      ref={ref}
      className="absolute inset-0 will-change-transform"
      style={reduce ? undefined : { y, scale: 1.16 }}
    >
      {children}
    </motion.div>
  );
}
