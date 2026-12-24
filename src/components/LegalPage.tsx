import Link from "next/link";
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { legal } from "@/data/studio-content";
import { fmt } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
}

/** Long-form layout for policy pages: structured header, sticky index and document card. */
export async function LegalPage({ title, intro, sections }: LegalPageProps) {
  const { lang, t, href } = await getLocale();
  const labels = t.legalPage.titles;
  // The body copy is still English-only: say so, and mark it so screen readers and fonts treat it as English.
  const bodyLang = lang === "en" ? undefined : "en";
  return (
    <div id="top">
      <Navbar page="legal" />
      <main id="main" className="pt-[76px]">
        <div className="mx-auto max-w-[1320px] px-6 pb-20 pt-10 md:px-10 md:pb-28 md:pt-16">
          <header className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:pb-12 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="mono-label text-ink-2">{fmt(t.legalPage.eyebrow, { date: t.legalPage.updated })}</p>
              <h1 className="font-display-tight mt-4 text-[clamp(2.4rem,5.4vw,4.5rem)] font-medium">{title}</h1>
              <div lang={bodyLang} className="mt-4 text-base leading-relaxed text-ink-2 md:text-lg">
                {intro}
              </div>
              {t.legalPage.notice && <p className="mt-4 text-sm text-ink-3">{t.legalPage.notice}</p>}
            </div>

            <nav
              aria-label={t.legalPage.docs}
              className="inline-flex self-start rounded-full bg-plaster p-1 ring-1 ring-hairline lg:self-end"
            >
              {legal.links.map(l => {
                const active = labels[l.href] === title;
                return (
                  <Link
                    key={l.href}
                    href={href(l.href)}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "rounded-full bg-deep px-4 py-2 text-xs font-medium text-light"
                        : "rounded-full px-4 py-2 text-xs font-medium text-ink-2 transition-colors hover:text-ink"
                    }
                  >
                    {labels[l.href]}
                  </Link>
                );
              })}
            </nav>
          </header>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[260px_1fr] lg:gap-14">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav aria-label={t.legalPage.onThisPage} className="rounded-2xl border border-hairline bg-light/70 p-5">
                <p className="mono-label text-ink-3">{t.legalPage.onThisPage}</p>
                <ol className="mt-4 grid gap-1">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="grid grid-cols-[1.75rem_1fr] items-baseline rounded-lg px-2 py-1.5 text-sm text-ink-2 transition-colors hover:bg-plaster/70 hover:text-ink"
                      >
                        <span className="mono-label text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div lang={bodyLang} className="legal-prose rounded-3xl bg-light p-6 ring-1 ring-hairline sm:p-10 md:p-12">
              {sections.map((s, i) => (
                <section
                  key={s.id}
                  id={s.id}
                  aria-labelledby={`${s.id}-h`}
                  className="border-t border-hairline py-8 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <div className="grid gap-1 sm:grid-cols-[2.5rem_1fr] sm:items-baseline sm:gap-3">
                    <span className="mono-label text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h2 id={`${s.id}-h`} className="font-display-tight text-xl font-medium text-ink md:text-2xl">
                        {s.title}
                      </h2>
                      <div className="mt-3.5 max-w-[66ch] text-[0.95rem] leading-relaxed">{s.body}</div>
                    </div>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
