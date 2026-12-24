"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ease } from "@/lib/motion";

/**
 * Counts a leading integer up from zero once it scrolls into view ("400+" → 0…400, then "+").
 * Years are left alone: counting to 2014 reads as noise.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduce = useReducedMotion();
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : NaN;
  const suffix = match?.[2] ?? "";
  const counts = !reduce && Number.isFinite(target) && !(target >= 1900 && target <= 2100);

  useEffect(() => {
    const el = ref.current;
    if (!inView || !counts || !el) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease,
      onUpdate: v => {
        el.textContent = Math.round(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, counts, target, suffix]);

  if (!counts) return <>{value}</>;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
    </>
  );
}
