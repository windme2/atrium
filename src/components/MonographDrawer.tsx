"use client";

import Link from "next/link";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { SaveButton } from "./Collection";
import { CropImage } from "./CropImage";
import { ProjectBody } from "./ProjectBody";
import type { Project } from "@/data/studio-content";
import { useLocale } from "@/i18n/context";
import { ease, SWIPE_DISMISS } from "@/lib/motion";

interface MonographDrawerProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MonographDrawer({ project, onClose }: MonographDrawerProps) {
  const { t, href, caption } = useLocale();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragControls = useDragControls();
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  const isOpen = project !== null;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-deep/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="monograph-title"
            className="drawer-scroll absolute inset-y-0 right-0 flex w-full max-w-[760px] touch-pan-y flex-col overflow-y-auto rounded-l-[2rem] border-l border-hairline bg-obsidian"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease }}
            // Swipe right to dismiss. Touch and pen only: mouse drags would fight text selection.
            drag="x"
            dragListener={false}
            dragControls={dragControls}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.5 }}
            onPointerDown={e => {
              if (e.pointerType !== "mouse") dragControls.start(e);
            }}
            onDragEnd={(_, info) => {
              if (info.offset.x > SWIPE_DISMISS.distance || info.velocity.x > SWIPE_DISMISS.velocity) onClose();
            }}
          >
            <div className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-hairline bg-obsidian/90 px-6 backdrop-blur-md md:px-10">
              <p className="mono-label text-ink-2">
                {project.year} · {project.type}
              </p>
              <SaveButton project={project} className="ml-auto" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t.drawer.close}
                className="-mr-2 p-2 text-ink transition-colors hover:text-oak"
              >
                <X size={22} strokeWidth={1.25} />
              </button>
            </div>

            <CropImage
              crop={project.gallery[0]}
              alt={caption(project.gallery[0])}
              sizes="(min-width: 760px) 760px, 100vw"
              className="mx-4 mt-4 aspect-[16/10] shrink-0 rounded-3xl"
              priority
            />

            <div className="px-6 pb-16 pt-10 md:px-10">
              <h2 id="monograph-title" className="font-display-tight text-[clamp(2.2rem,4.5vw,3.5rem)] font-medium text-ink">
                {project.name}
              </h2>
              <ProjectBody project={project} heading="h3" onNavigate={onClose} />
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href={href(`/projects/${project.id}`)}
                  onClick={onClose}
                  className="inline-block rounded-full bg-deep px-6 py-3 text-light"
                >
                  {t.drawer.viewFull}
                </Link>
                <Link href="#commission" onClick={onClose} className="inline-block rounded-full border border-deep px-6 py-3">
                  {t.drawer.start}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
