"use client";

import Link from "next/link";
import { brand } from "@/data/studio-content";
import { useLocale } from "@/i18n/context";

export function Wordmark({ footer = false, onClick }: { footer?: boolean; onClick?: () => void }) {
  const { t, href } = useLocale();
  return (
    <Link href={href("/#top")} onClick={onClick} className={footer ? "wordmark footer-brand" : "wordmark"} aria-label={brand.displayName}>
      <svg viewBox="0 0 100 122" fill="none" aria-hidden>
        <path fill="var(--logo-arch)" d="M0 122V50A50 50 0 0 1 26.2 6V122ZM40 1A50 50 0 0 1 100 50V122H73.8V50A23.8 23.8 0 0 0 40 28.4Z" />
        <path fill="var(--logo-dome)" d="M40 122V96.8A31.6 31.6 0 0 1 90.7 122Z" />
      </svg>
      <span className="wordmark-text">
        <span>{brand.name}</span>
        {footer && <small>{t.footer.interiorDesign}</small>}
      </span>
    </Link>
  );
}
