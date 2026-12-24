"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { crops } from "@/data/studio-content";
import { SaveButton } from "./Collection";
import { Magnetic } from "./Magnetic";
import { MonographDrawer } from "./MonographDrawer";
import { TextReveal } from "./TextReveal";
import { fmt } from "@/i18n/config";
import { useLocale } from "@/i18n/context";
import { ease } from "@/lib/motion";

const copy = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };
const copyItem = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

const slideIds = ["sathorn-boardroom", "ledge-house", "ember-ash-dining", "tie-rod-pavilion"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const touch = useRef({ x: 0, y: 0 });
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { t, c, caption } = useLocale();
  const slides = useMemo(() => slideIds.map(id => c.projects.find(project => project.id === id)!), [c.projects]);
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
  }, [inView, playing, open, index, slides.length]);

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
        aria-label={t.hero.region}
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
                alt={caption(preview)}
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
            {t.hero.eyebrow}
          </motion.p>
          <TextReveal as="h1" inherit>
            {t.hero.headline}
          </TextReveal>
          <motion.p variants={copyItem} className="hero-sub">
            {t.hero.sub}
          </motion.p>
          <motion.div variants={copyItem}>
            <Magnetic>
              <a href="#spaces" className="project-link">
                {t.hero.cta}
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <div className="hero-controls">
          <div className="hero-pager" role="group" aria-label={t.hero.group}>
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
                  aria-label={fmt(t.hero.show, { name: s.name })}
                  aria-current={i === index}
                  className={i === index ? "on" : undefined}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button type="button" className="step" aria-label={t.hero.prev} onClick={() => move(-1)}>
              <ArrowLeft aria-hidden />
            </button>
            <button type="button" className="step" aria-label={t.hero.next} onClick={() => move(1)}>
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
