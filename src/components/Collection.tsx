"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, X } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/data/studio-content";
import { CropImage } from "./CropImage";
import { useCollection } from "./Providers";

export function SaveButton({ project, className = "" }: { project: Project; className?: string }) {
  const { saved, toggle } = useCollection();
  const active = saved.some(p => p.id === project.id);
  return (
    <button type="button" className={`save-button ${className}`}
      aria-pressed={active} aria-label={`Save ${project.name}`}
      title={active ? "Remove from saved projects" : "Save project"}
      onClick={() => toggle(project)}>
      <motion.span key={String(active)} initial={false} whileTap={{scale:0.78}}>
        <Bookmark size={20} strokeWidth={1.5} fill={active ? "currentColor" : "none"} />
      </motion.span>
    </button>
  );
}

export function CollectionMenu({ closeNav }: { closeNav: () => void }) {
  const { saved } = useCollection();
  const dialog = useRef<HTMLDialogElement>(null);
  function close() { dialog.current?.close(); }

  return (
    <>
      <button type="button" className="save-button relative" aria-haspopup="dialog"
        aria-label={`Saved projects (${saved.length})`} title="Saved projects"
        onClick={() => { closeNav(); dialog.current?.showModal(); }}>
        <Bookmark size={20} strokeWidth={1.5} />
        {saved.length > 0 && <span key={saved.length} className="saved-count">{saved.length}</span>}
      </button>
      <dialog ref={dialog} className="collection" aria-labelledby="collection-title"
        onClick={event => { if (event.target === dialog.current) close(); }}>
        <div className="min-h-full p-6 sm:p-9">
          <div className="flex items-center justify-between">
            <p className="mono-label">Atrium / {saved.length} saved</p>
            <button className="save-button" aria-label="Close saved projects" onClick={close}><X size={21}/></button>
          </div>
          <h2 id="collection-title" className="my-6 font-accent text-5xl">Saved projects</h2>
          <p className="mb-6 text-sm text-ink-2">{saved.length
            ? "These projects will be included as inspiration in your brief."
            : "Tap the bookmark on a project to keep it here for your brief."}</p>
          <ul>
            {saved.map(project => (
              <motion.li layout="position" key={project.id} className="flex items-center gap-4 border-t border-hairline py-4">
                <Link href={`/projects/${project.id}`} onClick={close} className="group flex flex-1 items-center gap-4">
                  <CropImage crop={project.preview} sizes="88px" className="h-20 w-20 shrink-0 rounded-xl"/>
                  <div className="flex-1 group-hover:text-oak">{project.name}<p className="mt-1 text-xs text-ink-2">{project.location}</p></div>
                </Link>
                <SaveButton project={project} />
              </motion.li>
            ))}
          </ul>
          <Link href={saved.length ? "/contact" : "/projects"} onClick={close}
            className="mt-6 flex items-center justify-center rounded-full bg-deep px-6 py-4 text-sm text-light transition-colors hover:bg-oak">
            {saved.length ? "Start a project" : "Explore projects"}
          </Link>
        </div>
      </dialog>
    </>
  );
}
