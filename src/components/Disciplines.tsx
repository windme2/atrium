"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CropImage } from "./CropImage";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { useLocale } from "@/i18n/context";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Disciplines({ standalone = false }: { standalone?: boolean }) {
  const { t, c, href, caption } = useLocale();
  const { disciplines, engagementModels, sections } = c;
  const [active, setActive] = useState(0);
  // Only the first image fades in; after a tab switch the panel itself crossfades, and a second delayed fade looks like a flicker.
  const [switched, setSwitched] = useState(false);
  const select = (i: number) => {
    setActive(i);
    setSwitched(true);
  };
  const current = disciplines[active];
  const contactHref = standalone ? href("/contact") : "#commission";

  return (
    <section id="disciplines" className="bg-plaster py-12 md:py-24" aria-labelledby="disciplines-h">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
          <div id="disciplines-h">
            <SectionHeader pageTitle={standalone} {...sections.disciplines} />
          </div>
          <div className="flex flex-col items-start gap-3 lg:max-w-md lg:items-end lg:text-right">
            <p className="hidden text-sm leading-relaxed text-ink-2 sm:block md:text-base">{t.disciplines.intro}</p>
            <Link href={contactHref} className="more-link">
              {t.disciplines.discuss} <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Service selector: compact segmented pills on mobile, full detail cards on desktop */}
        <div role="tablist" aria-label={t.disciplines.tablist} className="mt-6 md:mt-14">
          <div className="grid grid-cols-3 gap-1 rounded-full bg-obsidian p-1 ring-1 ring-hairline md:hidden">
            {disciplines.map((d, i) => {
              const isSelected = i === active;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  id={`service-tab-m-${d.id}`}
                  aria-selected={isSelected}
                  aria-controls={`service-panel-${current.id}`}
                  onClick={() => select(i)}
                  className={cn(
                    "relative min-h-11 rounded-full px-2 py-2 text-center text-xs font-medium tracking-tight transition-colors duration-300",
                    isSelected ? "text-light" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="service-tab-pill"
                      transition={{ duration: 0.38, ease }}
                      className="absolute inset-0 rounded-full bg-deep"
                    />
                  )}
                  <span className="relative z-10">{d.shortTitle}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden gap-4 md:grid md:grid-cols-3">
            {disciplines.map((d, i) => {
              const isSelected = i === active;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  id={`service-tab-${d.id}`}
                  aria-selected={isSelected}
                  aria-controls={`service-panel-${current.id}`}
                  onClick={() => select(i)}
                  className={cn(
                    "group relative rounded-2xl border p-6 text-left transition-all duration-300",
                    isSelected
                      ? "border-oak bg-light shadow-[0_12px_32px_-20px_rgba(46,44,40,0.35)]"
                      : "border-hairline bg-obsidian/60 hover:border-oak/50 hover:bg-light/70",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="block text-xl font-medium tracking-tight text-ink">{d.title}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full transition-colors duration-300",
                        isSelected ? "bg-oak" : "bg-hairline group-hover:bg-oak/50",
                      )}
                    />
                  </div>
                  <span className="mt-2 block text-sm leading-relaxed text-ink-2">{d.subtitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active service presentation stage */}
        <Reveal className="mt-4 md:mt-6">
          <div
            role="tabpanel"
            id={`service-panel-${current.id}`}
            aria-labelledby={`service-tab-${current.id}`}
            className="relative overflow-hidden rounded-3xl bg-light ring-1 ring-hairline md:rounded-[2rem]"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                // Crossfade: the old content is lifted out of the flow and fades while the new one fades in on top,
                // so the panel is never empty (waiting for the exit first left a blank box and read as a flicker).
                exit={{ opacity: 0, transition: { duration: 0.28, ease: "easeOut" } }}
                transition={{ duration: 0.32, ease }}
                className="grid items-stretch lg:grid-cols-[1.08fr_1fr]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface lg:aspect-auto lg:min-h-[480px]">
                  <motion.div
                    initial={{ scale: 1.03 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.55, ease }}
                    className="h-full w-full"
                  >
                    <CropImage
                      crop={current.image}
                      alt={caption(current.image)}
                      fade={!switched}
                      sizes="(min-width: 1024px) 660px, 100vw"
                      className="h-full w-full"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/85 via-deep/35 to-transparent p-4 pt-12 text-light md:p-8 md:pt-16">
                    <p className="mono-label text-mustard">{t.disciplines.idealFor}</p>
                    <p className="mt-0.5 text-sm text-light/95 md:mt-1 md:text-base">{current.idealFor}</p>
                    <p className="mt-1 hidden text-xs text-light/70 md:block">{caption(current.image)}</p>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-5 sm:p-7 md:p-10 lg:p-12">
                  <div>
                    <p className="mono-label text-oak">{current.title}</p>
                    <h3 className="font-display-tight mt-2.5 text-[clamp(1.5rem,3vw,2.65rem)] font-medium text-ink md:mt-4">
                      {current.subtitle}
                    </h3>
                    <p className="mt-3 max-w-[50ch] text-sm leading-relaxed text-ink-2 md:mt-4 md:text-base">{current.description}</p>

                    <p className="mono-label mt-5 text-ink-3 md:mt-8">{t.disciplines.included}</p>
                    <ul className="mt-2.5 divide-y divide-hairline md:mt-4 md:grid md:grid-cols-2 md:gap-3 md:divide-y-0">
                      {current.items.map(item => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 py-2.5 text-sm leading-snug text-ink md:rounded-xl md:bg-obsidian/70 md:p-3.5 md:ring-1 md:ring-hairline/70"
                        >
                          <Check size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-oak" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5 md:mt-8 md:gap-4 md:pt-6">
                    <Link
                      href={contactHref}
                      className="mono-label inline-flex w-full items-center justify-center rounded-full bg-deep px-6 py-3.5 text-obsidian transition-colors hover:bg-oak sm:w-auto"
                    >
                      {t.disciplines.inquire}
                    </Link>
                    <Link
                      href={href("/projects")}
                      className="hidden text-sm text-ink-2 underline underline-offset-4 transition-colors hover:text-oak sm:inline"
                    >
                      {t.disciplines.seeWork}
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Engagement models: compact divided list on mobile, 3 cards on desktop */}
        <ul
          aria-label="Ways to work with Atrium"
          className="mt-4 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-obsidian/75 md:mt-8 md:grid md:grid-cols-3 md:gap-4 md:divide-y-0 md:overflow-visible md:border-0 md:bg-transparent"
        >
          {engagementModels.map(m => (
            <li key={m.label} className="px-4 py-3.5 md:rounded-2xl md:border md:border-hairline md:bg-obsidian/75 md:px-6 md:py-5">
              <p className="mono-label text-oak">{m.label}</p>
              <p className="mt-1 text-xs text-ink-2 md:mt-1.5 md:text-sm">{m.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
