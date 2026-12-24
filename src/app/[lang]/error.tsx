"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLocale } from "@/i18n/context";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  const { t, href } = useLocale();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="grid min-h-svh place-items-center px-6">
      <div className="max-w-xl text-center">
        <p className="mono-label text-ink-2">{t.error.eyebrow}</p>
        <h1 className="font-display-tight mt-5 text-[clamp(2.4rem,5vw,4rem)] font-medium">{t.error.title}</h1>
        <p className="mx-auto mt-6 max-w-[42ch] text-ink-2">{t.error.body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button type="button" onClick={() => retry()} className="mono-label rounded-full bg-deep px-8 py-4 text-obsidian">
            {t.error.retry}
          </button>
          <Link href={href("/")} className="mono-label rounded-full border border-deep px-8 py-4">
            {t.error.home}
          </Link>
        </div>
      </div>
    </main>
  );
}
