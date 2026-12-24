"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Material } from "@/data/studio-content";
import { fmt } from "@/i18n/config";
import { useLocale } from "@/i18n/context";
import { Accordion } from "./Accordion";
import { CropImage } from "./CropImage";
import { Reveal } from "./Reveal";
import { Sample } from "./Sample";
import { SectionHeader } from "./SectionHeader";

function MaterialRow({ material: m }: { material: Material }) {
  const { t } = useLocale();
  const rowRef = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start end", "end start"] });
  const swatchY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <li ref={rowRef} id={m.id} className="material-row scroll-mt-28">
      <Reveal className="material-scene">
        <figure className="relative">
          <CropImage
            crop={m.scene}
            sizes="(min-width:1320px) 620px, (min-width:768px) 48vw, 100vw"
            className="aspect-[16/10] w-full rounded-[clamp(18px,2vw,28px)]"
          />
          <motion.span style={{ y: reduce ? 0 : swatchY }} className="material-sample block overflow-hidden">
            <Sample material={m} className="block h-full w-full" />
          </motion.span>
        </figure>
      </Reveal>

      <Reveal delay={0.08} className="material-copy">
        <p className="mono-label flex items-center gap-3 text-ink-2">
          <span aria-hidden className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: m.hex }} />
          {fmt(t.materials.sample, { hex: m.hex })}
        </p>
        <h3 className="mt-4 font-accent text-[clamp(2.35rem,4vw,4rem)] leading-none tracking-tight">{m.name}</h3>
        <p className="mt-4 text-ink-2">{m.summary}</p>
        <Accordion label={t.materials.specs} className="mt-6 border-y border-hairline">
          <dl className="grid gap-4 pb-6">
            {[
              [t.materials.origin, m.origin],
              [t.materials.finish, m.finish],
              [t.materials.acoustics, m.acoustic],
              [t.materials.care, m.maintenance],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="mono-label text-oak">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-2">{value}</dd>
              </div>
            ))}
          </dl>
        </Accordion>
      </Reveal>
    </li>
  );
}

export function Materiality() {
  const { c } = useLocale();
  const { materials, sections } = c;
  return (
    <section id="materials" className="on-light bg-light py-12 md:py-24" aria-labelledby="materials-h">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div id="materials-h">
          <SectionHeader pageTitle eyebrow={sections.materials.eyebrow} heading={sections.materials.heading} />
        </div>
        <ol className="mt-12 grid gap-14 md:mt-16 md:gap-20">
          {materials.map(m => (
            <MaterialRow key={m.id} material={m} />
          ))}
        </ol>
      </div>
    </section>
  );
}
