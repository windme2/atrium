"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { ease } from "@/lib/motion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

interface StaggerProps {
  as?: "div" | "ul" | "ol";
  className?: string;
  children: ReactNode;
}

/** Reveals its StaggerItem children one after another when scrolled into view. */
export function Stagger({ as = "div", className, children }: StaggerProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </Tag>
  );
}

interface StaggerItemProps {
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
}

export function StaggerItem({ as = "div", className, children }: StaggerItemProps) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={item}>
      {children}
    </Tag>
  );
}
