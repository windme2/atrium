"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { SaveButton } from "./Collection";
import { ViewTransition } from "react";
import { CropImage } from "./CropImage";
import { SectionHeader } from "./SectionHeader";
import { projectFilters, type ProjectFilter } from "@/data/studio-content";
import { fmt } from "@/i18n/config";
import { useLocale } from "@/i18n/context";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function SelectedSpaces({ preview = false }: { preview?: boolean } = {}) {
  const reducedMotion = useReducedMotion();
  const { t, c, href } = useLocale();
  const [filter, setFilter] = useState<ProjectFilter>("ALL");

  const projects = c.projects;
  const visible = useMemo(
    () => (preview ? projects.slice(0, 3) : filter === "ALL" ? projects : projects.filter(p => p.type === filter)),
    [filter, preview, projects],
  );

  return (
    <section id="spaces" className="bg-obsidian py-12 md:py-24" aria-labelledby="spaces-h">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center lg:flex-row lg:items-end">
          <div id="spaces-h">
            <SectionHeader pageTitle={!preview} eyebrow={c.sections.spaces.eyebrow} heading={c.sections.spaces.heading} />
          </div>
          {preview ? (
            <Link href={href("/projects")} className="more-link">
              {t.spaces.allProjects} <ArrowRight size={16} />
            </Link>
          ) : (
            <div role="group" aria-label={t.spaces.filterLabel} className="flex flex-wrap gap-1 self-start lg:self-auto">
              {projectFilters.map(f => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "mono-label relative rounded-full px-3.5 py-2.5 transition-colors duration-300",
                    filter === f ? "text-obsidian" : "text-ink-2 hover:bg-surface hover:text-ink",
                  )}
                >
                  {filter === f && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ duration: 0.38, ease }}
                      className="absolute inset-0 rounded-full bg-deep"
                    />
                  )}
                  <span className="relative z-10">{t.spaces.filters[f]}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <ul
          aria-live="polite"
          className={cn("mt-7 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-3", preview && "preview-track")}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map(p => (
              <motion.li
                key={p.id}
                className="relative"
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease }}
              >
                <Link href={href(`/projects/${p.id}`)} className="group block w-full text-left">
                  <motion.span
                    className="relative block overflow-hidden [--frame-radius:clamp(18px,2vw,28px)] rounded-[var(--frame-radius)]"
                    initial={false}
                    whileInView={
                      reducedMotion
                        ? undefined
                        : { clipPath: ["inset(0 0 9% 0 round var(--frame-radius))", "inset(0 0 0% 0 round var(--frame-radius))"] }
                    }
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.85, ease }}
                  >
                    <ViewTransition name={`project-${p.id}`} share="project-morph" default="none">
                      <CropImage
                        crop={p.preview}
                        sizes="(min-width:1320px) 398px, (min-width:1024px) calc((100vw - 128px) / 3), (min-width:640px) 50vw, 100vw"
                        className="aspect-[3/2] w-full transition-transform duration-700 group-hover:scale-105"
                      />
                    </ViewTransition>
                  </motion.span>
                  <span className="font-display-tight mt-5 block text-2xl font-medium text-ink md:text-[1.75rem]">{p.name}</span>
                  <span className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                    {[p.year, p.type, fmt(t.spaces.sqm, { area: p.area }), p.location].map(t => (
                      <span key={t} className="mono-label text-ink-2">
                        {t}
                      </span>
                    ))}
                  </span>
                </Link>
                <SaveButton project={p} className="card-save" />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
