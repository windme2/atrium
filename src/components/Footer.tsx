"use client";

import { Wordmark } from "./Wordmark";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { brand, legal, nav } from "@/data/studio-content";
import { useLocale } from "@/i18n/context";

const icons = {
  Instagram: (
    <g stroke="currentColor" fill="none" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.7" />
      <circle cx="18" cy="6" r="1.3" fill="currentColor" stroke="none" />
    </g>
  ),
  LinkedIn: (
    <path
      d="M3 2h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm2 7v10h3V9Zm1.5-4.9a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 1 0 0-3.4ZM10 9v10h3v-5.3c0-3 3.5-3.2 3.5 0V19h3v-6.4c0-4.9-5-4.7-6.5-2.4V9Z"
      fillRule="evenodd"
    />
  ),
  Behance: (
    <path
      fillRule="evenodd"
      d="M0 5h6.6c4.8 0 5.9 4.9 2.8 6.4 4.1 1.4 2.7 7.6-2.4 7.6H0Zm3 2.4v3.1h3.1c2.5 0 2.6-3.1 0-3.1Zm0 5.4v3.8h3.6c2.7 0 2.8-3.8 0-3.8ZM15.5 5h6v1.7h-6ZM24 14.5h-8.1c.2 3.1 3.9 3.4 5 1.4h2.8c-1.7 5.7-10.8 4.4-10.8-2.1 0-7.6 11.5-7.8 11.1.7Zm-8.1-1.9H21c-.2-3.1-4.6-3.2-5.1 0Z"
    />
  ),
};

export function Footer() {
  const { t, href } = useLocale();
  const legalLabels: Record<string, string> = { "/privacy": t.footer.privacy, "/terms": t.footer.terms };
  return (
    <footer className="studio-footer bg-deep text-light">
      <div className="mx-auto max-w-[1320px] px-6 pt-10 md:px-10 md:pt-16">
        <div className="grid gap-7 pb-9 md:grid-cols-[2fr_1fr_auto] md:gap-12 md:pb-14">
          <div>
            <Wordmark footer />
            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-light/80 md:text-base">{t.footer.blurb}</p>
            <a className="mt-3 inline-block [overflow-wrap:anywhere]" href={`mailto:${brand.email}`}>
              {brand.email}
            </a>
          </div>
          <nav aria-label={t.footer.footerNav} className="footer-nav">
            <p className="mono-label mb-3 hidden text-mustard md:block">{t.footer.explore}</p>
            {nav.map(item => (
              <Link key={item.href} href={href(item.route)}>
                {t.nav[item.route]}
              </Link>
            ))}
          </nav>
          <nav aria-label={t.footer.social}>
            <p className="mono-label mb-4 hidden text-mustard md:block">{t.footer.connect}</p>
            <div className="social-row">
              {brand.socials.map(s => (
                <a key={s.label} href={s.href} aria-label={s.label} title={s.label} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden>
                    {icons[s.label]}
                  </svg>
                </a>
              ))}
            </div>
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 py-6 text-xs text-light/80 sm:text-sm">
          <p>
            © {brand.year} {brand.displayName} by windyoncloud
          </p>
          <nav aria-label={t.footer.legal} className="flex gap-5">
            {legal.links.map(l => (
              <Link key={l.href} href={href(l.href)} className="flex min-h-11 items-center">
                {legalLabels[l.href]}
              </Link>
            ))}
          </nav>
          <a href="#top" aria-label={t.backToTop} className="flex min-h-11 min-w-11 items-center justify-center gap-3">
            <span className="hidden sm:inline">{t.backToTop}</span>
            <ArrowUp size={18} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
