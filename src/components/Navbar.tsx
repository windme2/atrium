"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CollectionMenu } from "./Collection";
import { ScrollProgress } from "./ScrollProgress";
import { Wordmark } from "./Wordmark";
import { brand, nav } from "@/data/studio-content";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar({
  page = "home",
}: {
  page?: "home" | "projects" | "services" | "studio" | "materials" | "contact" | "legal" | "none";
}) {
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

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
    const panel = panelRef.current;
    panel?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      // Keep Tab inside the menu: toggle button + panel links.
      const nodes = [toggleRef.current, ...panel.querySelectorAll<HTMLElement>("a[href]")].filter((n): n is HTMLElement => !!n);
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
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const destination = (item: (typeof nav)[number]) => (page === "home" && item.route === "/contact" ? item.href : item.route);
  const startHref = page === "home" ? "#commission" : "/contact";
  const onDark = page === "home" && !pastHero && !open;

  return (
    <header className={cn("site-header fixed inset-x-0 top-0 z-50", onDark && "transparent")}>
      {!onDark && <ScrollProgress />}
      <div className="nav-row">
        <Wordmark onClick={() => setOpen(false)} />
        <nav aria-label="Primary" className="hidden lg:flex gap-5 xl:gap-9">
          {nav.map(item => (
            <Link key={item.href} href={destination(item)} aria-current={page !== "home" && item.route === "/" + page ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <CollectionMenu closeNav={() => setOpen(false)} />
          <Link href={startHref} onClick={() => setOpen(false)} className="inquire" style={open ? { display: "none" } : undefined}>
            Start a project
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-[color-mix(in_srgb,currentColor_30%,transparent)] transition-colors duration-300 hover:bg-[color-mix(in_srgb,currentColor_8%,transparent)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(v => !v)}
          >
            <motion.span
              key={open ? "close" : "open"}
              className="grid place-items-center"
              initial={{ opacity: 0, rotate: open ? -90 : 90, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.45, ease }}
            >
              {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </motion.span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            tabIndex={-1}
            style={{ outline: "none" }}
            className="fixed inset-x-0 bottom-0 top-[76px] z-40 flex flex-col overflow-y-auto overscroll-contain border-t border-hairline bg-obsidian px-[var(--edge)] pb-[max(24px,env(safe-area-inset-bottom))] text-ink"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)", transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }}
            transition={{ duration: 0.75, ease }}
          >
            <nav aria-label="Mobile" className="pt-2">
              <ul>
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-hairline"
                    initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.9, delay: 0.16 + i * 0.07, ease }}
                  >
                    <Link
                      href={destination(item)}
                      onClick={() => setOpen(false)}
                      aria-current={page !== "home" && item.route === "/" + page ? "page" : undefined}
                      className="group flex min-h-[clamp(4.25rem,10svh,5.75rem)] items-center py-3 aria-[current=page]:text-[var(--logo-arch)]"
                    >
                      <span className="font-display-tight origin-left text-[clamp(2.125rem,10vw,3rem)] font-medium transition-[transform,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:translate-x-2.5 group-hover:scale-[1.04] group-hover:text-[var(--logo-arch)] group-focus-visible:translate-x-2.5 group-focus-visible:scale-[1.04] group-focus-visible:text-[var(--logo-arch)] group-active:translate-x-2.5 group-active:scale-[1.04] group-active:text-[var(--logo-arch)]">
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-auto pt-8"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.9, delay: 0.6, ease }}
            >
              <Link
                href={startHref}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-full bg-deep py-2.5 pl-7 pr-2.5 text-[15px] font-medium text-light transition-transform duration-300 active:scale-[0.985]"
              >
                Start a project
                <span className="grid h-11 w-11 place-items-center rounded-full bg-light text-deep">
                  <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
                </span>
              </Link>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-6 text-sm">
                <div className="col-span-2 min-w-0">
                  <dt className="mono-label text-ink-3">Email</dt>
                  <dd className="mt-1.5 [overflow-wrap:anywhere]">
                    <a href={`mailto:${brand.email}`} className="underline decoration-hairline underline-offset-4">
                      {brand.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono-label text-ink-3">Studio</dt>
                  <dd className="mt-1.5">Bangkok, Thailand</dd>
                </div>
                <div>
                  <dt className="mono-label text-ink-3">Hours</dt>
                  <dd className="mt-1.5">{brand.hours}</dd>
                </div>
              </dl>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
