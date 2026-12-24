"use client";

import { motion, type Variants } from "framer-motion";
import { Fragment } from "react";
import { ease } from "@/lib/motion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const word: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease } },
};

interface TextRevealProps {
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  /** Plain text. Use "\n" for a forced line break. */
  children: string;
  /** Let a parent motion element with "hidden"/"show" variants trigger the reveal. */
  inherit?: boolean;
}

/** Headline whose words slide up out of a mask. Screen readers get the plain text. */
export function TextReveal({ as = "h2", id, className, children, inherit }: TextRevealProps) {
  const Tag = motion[as];
  const lines = children.split("\n").map(line => line.split(" "));
  const trigger = inherit
    ? {}
    : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -8% 0px" } };
  return (
    <Tag id={id} className={className} variants={container} {...trigger}>
      <span className="sr-only">{children.replace(/\n/g, " ")}</span>
      <span aria-hidden>
        {lines.map((words, l) => (
          <Fragment key={l}>
            {l > 0 ? <br /> : null}
            {words.map((w, i) => (
              <Fragment key={i}>
                {/* The padding/negative margin keeps descenders from being clipped by the mask. */}
                <span className="inline-block overflow-hidden pb-[0.15em] -mb-[0.15em] align-bottom">
                  <motion.span className="inline-block" variants={word}>
                    {w}
                  </motion.span>
                </span>
                {i < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
