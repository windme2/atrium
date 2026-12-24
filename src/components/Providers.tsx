"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { projects, type Project } from "@/data/studio-content";

const storageKey = "atrium.saved";
const Collection = createContext<{ saved: Project[]; toggle: (project: Project) => void } | null>(null);

export function useCollection() {
  const collection = useContext(Collection);
  if (!collection) throw new Error("Missing collection provider");
  return collection;
}

export function Providers({ children }: { children: ReactNode }) {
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
      <Collection.Provider value={{ saved, toggle }}>{children}</Collection.Provider>
    </MotionConfig>
  );
}
