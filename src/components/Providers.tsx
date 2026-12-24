"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { projects, type Project } from "@/data/studio-content";
import type { Locale } from "@/i18n/config";
import type { Content } from "@/i18n/content";
import { LocaleProvider } from "@/i18n/context";
import type { Dictionary } from "@/i18n/dictionaries";

const storageKey = "atrium.saved";
const Collection = createContext<{ saved: Project[]; toggle: (project: Project) => void } | null>(null);

export function useCollection() {
  const collection = useContext(Collection);
  if (!collection) throw new Error("Missing collection provider");
  return collection;
}

export function Providers({ children, lang, t, c }: { children: ReactNode; lang: Locale; t: Dictionary; c: Content }) {
  const [saved, setSaved] = useState<Project[]>([]);

  useEffect(() => {
    function restore() {
      try {
        const ids = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
        if (Array.isArray(ids)) setSaved(projects.filter(p => ids.includes(p.id)));
      } catch {
        /* Browsing with storage disabled still supports session saves. */
      }
    }
    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, []);

  function toggle(project: Project) {
    const exists = saved.some(p => p.id === project.id);
    const canonical = projects.find(p => p.id === project.id) ?? project;
    const next = exists ? saved.filter(p => p.id !== project.id) : [...saved, canonical];
    setSaved(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next.map(p => p.id)));
    } catch {
      /* Keep in memory. */
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <LocaleProvider lang={lang} t={t} c={c}>
        <Collection.Provider value={{ saved, toggle }}>{children}</Collection.Provider>
      </LocaleProvider>
    </MotionConfig>
  );
}
