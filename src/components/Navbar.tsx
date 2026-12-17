"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CollectionMenu } from "./Collection";
import { ScrollProgress } from "./ScrollProgress";
import { Wordmark } from "./Wordmark";
import { nav } from "@/data/studio-content";
import { cn, ease } from "@/lib/motion";

export function Navbar({ page = "home" }: { page?: "home" | "projects" | "services" | "studio" | "materials" | "contact" | "legal" | "none" }) {
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const destination = (item: (typeof nav)[number]) =>
    page === "home" && item.route === "/contact" ? item.href : item.route;
  const startHref = page === "home" ? "#commission" : "/contact";
  const onDark = page === "home" && !pastHero && !open;

  return (
    <header className={cn("site-header fixed inset-x-0 top-0 z-50", onDark && "transparent")}>
      {!onDark && <ScrollProgress />}
      <div className="nav-row">
        <Wordmark onClick={() => setOpen(false)} />
        <nav aria-label="Primary" className="hidden lg:flex gap-5 xl:gap-9">
          {nav.map(item => <Link key={item.href} href={destination(item)} aria-current={page !== "home" && item.route === "/" + page ? "page" : undefined}>{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <CollectionMenu closeNav={() => setOpen(false)} />
          <Link href={startHref} onClick={() => setOpen(false)} className="inquire">
            Start a project
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="-mr-1 rounded-full p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} strokeWidth={1.25} /> : <Menu size={22} strokeWidth={1.25} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="max-h-[calc(100dvh-72px)] overflow-auto border-t border-hairline bg-obsidian p-6 text-ink"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease }}
          >
            <nav aria-label="Mobile">
              <ul>
                {nav.map((item) => (
                  <li key={item.href} className="border-b border-hairline last:border-0">
                    <Link
                      href={destination(item)}
                      onClick={() => setOpen(false)}
                      className="font-display-tight flex items-baseline gap-4 py-3 text-3xl font-medium"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={startHref}
                onClick={() => setOpen(false)}
                className="mono-label mt-4 block rounded-full bg-mustard py-4 text-center text-deep"
              >
                Start a project
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
