"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface MagneticProps {
  children: ReactNode;
  /** Largest pull in px, so the control never strays far from where people expect it. */
  max?: number;
  className?: string;
}

/**
 * Nudges its child a few pixels toward a mouse pointer. Mouse only: touch and pen never
 * hover, and reduced-motion users get a static control. The target stays within `max`
 * px of its resting place, so click targets and focus rings are unaffected.
 */
export function Magnetic({ children, max = 8, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 220, damping: 20, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const clamp = (v: number) => Math.max(-max, Math.min(max, v));
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className={className ?? "inline-block"}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={e => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set(clamp((e.clientX - (r.left + r.width / 2)) * 0.2));
        y.set(clamp((e.clientY - (r.top + r.height / 2)) * 0.2));
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </motion.span>
  );
}
