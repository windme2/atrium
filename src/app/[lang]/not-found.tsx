"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLocale } from "@/i18n/context";

export default function NotFound() {
  const { t, href } = useLocale();
  return (
    <div id="top">
      <title>{`${t.meta.notFound} | Atrium`}</title>
      <Navbar page="none" />
      <main id="main" className="grid min-h-[78svh] place-items-center px-6 pt-[76px]">
        <div className="max-w-xl py-24 text-center">
          <p className="mono-label text-ink-2">{t.notFound.code}</p>
          <h1 className="font-display-tight mt-5 text-[clamp(2.6rem,6vw,4.75rem)] font-medium">{t.notFound.title}</h1>
          <p className="mx-auto mt-6 max-w-[42ch] text-ink-2">{t.notFound.body}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <Link href={href("/projects")} className="more-link">
              {t.notFound.projects} <ArrowRight size={16} />
            </Link>
            <Link href={href("/")} className="more-link">
              {t.notFound.home} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
