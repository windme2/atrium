"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { crops, projects } from "@/data/studio-content";
import { SaveButton } from "./Collection";
import { Magnetic } from "./Magnetic";
import { MonographDrawer } from "./MonographDrawer";
import { TextReveal } from "./TextReveal";
import { ease } from "@/lib/motion";

const copy = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };
const copyItem = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

const slides = ["sathorn-boardroom", "ledge-house", "ember-ash-dining", "tie-rod-pavilion"].map(id =>
  projects.find(project => project.id === id)!,
);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const touch = useRef({ x: 0, y: 0 });
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.5 });
  const playing = !reduce;

  useEffect(() => {
    if (!inView || !playing || open) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !document.querySelector("dialog[open], #mobile-menu")) {
        setIndex(i => (i + 1) % slides.length);
      }
    }, 6000);
    return () => window.clearInterval(timer);
  }, [inView, playing, open, index]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const project = slides[index];
  const move = (step: number) => {
    setIndex(i => (i + slides.length + step) % slides.length);
  };

  return (
    <>
      <section
        id="top"
        className="hero"
        ref={ref}
        aria-label="Featured interiors"
        onKeyDown={e => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={e => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={e => {
          const delta = touch.current.x - e.changedTouches[0].clientX;
          if (Math.abs(delta) > Math.max(65, Math.abs(touch.current.y - e.changedTouches[0].clientY))) move(Math.sign(delta));
        }}
      >
        <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : y }}>
          {slides.map(({ preview }, i) => {
            const photo = crops[preview];
            return (
              <Image
                key={preview}
                src={photo.src}
                alt={photo.caption}
                fill
                sizes="(max-aspect-ratio: 1/1) 170svh, 100vw"
                quality={90}
                preload={i === 0}
                aria-hidden={i !== index}
                className={i === index ? "scene current" : "scene"}
              />
            );
          })}
        </motion.div>

        <motion.div className="hero-copy" variants={copy} initial="hidden" animate="show">
          <motion.p variants={copyItem} className="eyebrow">
            Interior design studio
          </motion.p>
          <TextReveal as="h1" inherit>
            {"Quiet spaces\nLasting form"}
          </TextReveal>
          <motion.p variants={copyItem} className="hero-sub">
            Homes, workplaces and restaurants in Bangkok, shaped by natural light and honest materials.
          </motion.p>
          <motion.div variants={copyItem}>
            <Magnetic>
              <a href="#spaces" className="project-link">
                Explore projects
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <div className="hero-controls">
          <div className="hero-pager" role="group" aria-label="Featured projects">
            <span className="count" aria-hidden>
              {String(index + 1).padStart(2, "0")}
              <i>/</i>
              {String(slides.length).padStart(2, "0")}
            </span>
            <div className="ticks">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Show ${s.name}`}
                  aria-current={i === index}
                  className={i === index ? "on" : undefined}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button type="button" className="step" aria-label="Previous project" onClick={() => move(-1)}>
              <ArrowLeft aria-hidden />
            </button>
            <button type="button" className="step" aria-label="Next project" onClick={() => move(1)}>
              <ArrowRight aria-hidden />
            </button>
          </div>
          <div className="ml-auto flex items-center gap-4">
            <SaveButton project={project} className="hero-save" />
            <button type="button" ref={trigger} className="featured" aria-haspopup="dialog" onClick={() => setOpen(true)}>
              <span aria-live={playing ? "off" : "polite"}>
                <motion.span
                  key={project.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, ease }}
                >
                  {project.name}
                  <small>
                    {project.location} &nbsp; / &nbsp; {project.year}
                  </small>
                </motion.span>
              </span>
            </button>
          </div>
        </div>
      </section>

      <MonographDrawer
        project={open ? project : null}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      />
    </>
  );
}
