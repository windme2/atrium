"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { fmt } from "@/i18n/config";
import { useLocale } from "@/i18n/context";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Process() {
  const { t, c } = useLocale();
  const { processSteps, sections } = c;
  const [active, setActive] = useState(0);
  const step = processSteps[active];
  const move = (delta: number) => setActive(i => (i + delta + processSteps.length) % processSteps.length);

  return (
    <section id="process" className="bg-obsidian py-12 md:py-24" aria-labelledby="process-h">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div id="process-h">
            <SectionHeader eyebrow={sections.process.eyebrow} heading={sections.process.heading} />
          </div>
          <p className="mono-label text-ink-2">{t.process.select}</p>
        </div>

        <div className="mt-7 md:mt-14">
          {/* Clean progress track sitting above the cards (no overlap) */}
          <div aria-hidden className="mb-5 hidden h-[2px] w-full overflow-hidden rounded-full bg-hairline md:block">
            <motion.span
              className="block h-full origin-left bg-oak"
              initial={false}
              animate={{ scaleX: (active + 1) / processSteps.length }}
              transition={{ duration: 0.5, ease }}
            />
          </div>

          <ol className="grid grid-cols-1 items-stretch gap-2.5 md:grid-cols-4 md:gap-5">
            {processSteps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="flex">
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls="process-detail"
                    onClick={() => setActive(i)}
                    className={cn(
                      "group flex h-full w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-300 md:flex-col md:items-start md:justify-between md:gap-6 md:p-5",
                      on
                        ? "border-oak bg-light shadow-[0_10px_28px_-18px_rgba(46,44,40,0.35)]"
                        : "border-hairline bg-light/45 hover:border-oak/60 hover:bg-light/90",
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-3">
                      <span
                        className={cn(
                          "mono-label grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-300 md:h-10 md:w-10",
                          on
                            ? "border-oak bg-oak text-light"
                            : "border-hairline bg-obsidian text-ink-2 group-hover:border-oak group-hover:text-oak",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <div className="min-w-0 flex-1 md:hidden">
                        <span
                          className={cn(
                            "block text-base leading-snug tracking-tight transition-colors",
                            on ? "font-medium text-ink" : "text-ink-2 group-hover:text-ink",
                          )}
                        >
                          {s.title}
                        </span>
                        <span className="mono-label mt-0.5 block text-ink-3">{s.timeline}</span>
                      </div>

                      <span
                        aria-hidden
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          on
                            ? "rotate-45 border-oak/30 bg-oak/10 text-oak"
                            : "border-hairline bg-obsidian/70 text-ink-2 group-hover:border-oak group-hover:bg-oak group-hover:text-light",
                        )}
                      >
                        <Plus size={15} strokeWidth={1.75} />
                      </span>
                    </div>

                    <div className="hidden w-full flex-1 flex-col justify-between md:flex">
                      <span
                        className={cn(
                          "block text-xl leading-[1.2] tracking-tight transition-colors duration-300 lg:text-2xl",
                          on ? "font-medium text-ink" : "text-ink-2 group-hover:text-ink",
                        )}
                      >
                        {s.title}
                      </span>
                      <span className="mono-label mt-4 block text-ink-3">
                        {on ? t.process.viewing : fmt(t.process.viewStage, { timeline: s.timeline })}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Spec strip */}
        <div
          id="process-detail"
          aria-live="polite"
          className="mt-5 overflow-hidden rounded-[1.75rem] bg-light ring-1 ring-hairline md:mt-8"
        >
          <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3.5 md:px-8 md:py-4">
            <p className="mono-label text-oak">
              {fmt(t.process.stageOf, {
                n: String(active + 1).padStart(2, "0"),
                total: String(processSteps.length).padStart(2, "0"),
                title: step.title,
              })}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={t.process.prev}
                onClick={() => move(-1)}
                className="grid h-9 w-9 place-items-center rounded-full border border-hairline text-ink transition-colors hover:border-oak hover:text-oak"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label={t.process.next}
                onClick={() => move(1)}
                className="grid h-9 w-9 place-items-center rounded-full border border-hairline text-ink transition-colors hover:border-oak hover:text-oak"
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.dl
              key={step.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease }}
              className="grid md:grid-cols-[1fr_3fr] md:divide-x md:divide-hairline"
            >
              <div className="p-5 md:p-8">
                <dt className="mono-label text-ink-3">{t.process.timeline}</dt>
                <dd className="mt-1.5 text-xl text-ink md:mt-2">{step.timeline}</dd>
              </div>
              <div className="border-t border-hairline p-5 md:border-t-0 md:p-8">
                <dt className="mono-label text-ink-3">{t.process.deliverables}</dt>
                <dd>
                  <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {step.deliverables.map(d => (
                      <li key={d} className="text-[0.95rem] text-ink-2">
                        · {d}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </motion.dl>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
