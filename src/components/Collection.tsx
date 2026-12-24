"use client";

import Link from "next/link";
import { motion, useDragControls } from "framer-motion";
import { Bookmark, X } from "lucide-react";
import { useRef, useState } from "react";
import { fmt } from "@/i18n/config";
import { useLocale } from "@/i18n/context";
import { ease, SWIPE_DISMISS } from "@/lib/motion";
import type { Project } from "@/data/studio-content";
import { CropImage } from "./CropImage";
import { useCollection } from "./Providers";

export function SaveButton({ project, className = "" }: { project: Project; className?: string }) {
  const { saved, toggle } = useCollection();
  const { t } = useLocale();
  const active = saved.some(p => p.id === project.id);
  return (
    <button
      type="button"
      className={`save-button ${className}`}
      aria-pressed={active}
      aria-label={fmt(t.collection.save, { name: project.name })}
      title={active ? t.collection.removeTitle : t.collection.saveTitle}
      onClick={() => toggle(project)}
    >
      <motion.span
        key={String(active)}
        initial={active ? { scale: 0.68, opacity: 0.4 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.38, ease: "easeOut" }}
        whileTap={{ scale: 0.78 }}
      >
        <Bookmark size={20} strokeWidth={1.5} fill={active ? "currentColor" : "none"} />
      </motion.span>
    </button>
  );
}

export function CollectionMenu({ closeNav }: { closeNav: () => void }) {
  const { saved } = useCollection();
  const { t, href } = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const dragControls = useDragControls();
  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <button
        type="button"
        className="save-button relative"
        aria-haspopup="dialog"
        aria-label={fmt(t.collection.savedCount, { count: saved.length })}
        title={t.collection.savedProjects}
        onClick={() => {
          closeNav();
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <Bookmark size={20} strokeWidth={1.5} />
        {saved.length > 0 && (
          <motion.span
            key={saved.length}
            className="saved-count"
            initial={{ scale: 0.68, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
          >
            {saved.length}
          </motion.span>
        )}
      </button>
      <motion.dialog
        ref={dialog}
        className="collection"
        aria-labelledby="collection-title"
        initial={false}
        animate={{ x: open ? 0 : "100%" }}
        transition={{ duration: 0.48, ease }}
        onClose={() => setOpen(false)}
        // Swipe right to dismiss. Touch and pen only: mouse drags would fight text selection.
        drag="x"
        dragListener={false}
        dragControls={dragControls}
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0, right: 0.5 }}
        onPointerDown={event => {
          if (event.pointerType !== "mouse") dragControls.start(event);
        }}
        onDragEnd={(_, info) => {
          if (info.offset.x > SWIPE_DISMISS.distance || info.velocity.x > SWIPE_DISMISS.velocity) close();
        }}
        onClick={event => {
          if (event.target === dialog.current) close();
        }}
      >
        <div className="min-h-full p-6 sm:p-9">
          <div className="flex items-center justify-between">
            <p className="mono-label">{fmt(t.collection.atriumSaved, { count: saved.length })}</p>
            <button className="save-button" aria-label={t.collection.close} onClick={close}>
              <X size={21} />
            </button>
          </div>
          <h2 id="collection-title" className="my-6 font-accent text-5xl">
            {t.collection.savedProjects}
          </h2>
          <p className="mb-6 text-sm text-ink-2">{saved.length ? t.collection.withItems : t.collection.empty}</p>
          <ul>
            {saved.map(project => (
              <motion.li layout="position" key={project.id} className="flex items-center gap-4 border-t border-hairline py-4">
                <Link href={href(`/projects/${project.id}`)} onClick={close} className="group flex flex-1 items-center gap-4">
                  <CropImage crop={project.preview} sizes="88px" className="h-20 w-20 shrink-0 rounded-xl" />
                  <div className="flex-1 group-hover:text-oak">
                    {project.name}
                    <p className="mt-1 text-xs text-ink-2">{project.location}</p>
                  </div>
                </Link>
                <SaveButton project={project} />
              </motion.li>
            ))}
          </ul>
          <Link
            href={saved.length ? href("/contact") : href("/projects")}
            onClick={close}
            className="mt-6 flex items-center justify-center rounded-full bg-deep px-6 py-4 text-sm text-light transition-colors hover:bg-oak"
          >
            {saved.length ? t.collection.start : t.collection.explore}
          </Link>
        </div>
      </motion.dialog>
    </>
  );
}
