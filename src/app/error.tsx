"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="grid min-h-svh place-items-center px-6">
      <div className="max-w-xl text-center">
        <p className="mono-label text-ink-2">Something went wrong</p>
        <h1 className="font-display-tight mt-5 text-[clamp(2.4rem,5vw,4rem)] font-medium">We couldn’t load this page.</h1>
        <p className="mx-auto mt-6 max-w-[42ch] text-ink-2">Please try again. If the problem continues, return to the home page.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button type="button" onClick={() => retry()} className="mono-label rounded-full bg-deep px-8 py-4 text-obsidian">
            Try again
          </button>
          <Link href="/" className="mono-label rounded-full border border-deep px-8 py-4">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
