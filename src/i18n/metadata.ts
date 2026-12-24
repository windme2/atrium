import type { Metadata } from "next";
import { brand } from "@/data/studio-content";
import { localizePath, type Locale } from "./config";
import { getDictionary, type Dictionary } from "./dictionaries";

const ogLocale: Record<Locale, string> = { en: "en_US", th: "th_TH" };

/** Canonical URL for this language plus hreflang links to every language. */
export function alternatesFor(lang: Locale, path: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizePath(lang, path),
    languages: { en: localizePath("en", path), th: localizePath("th", path), "x-default": localizePath("en", path) },
  };
}

type PageKey = keyof Dictionary["meta"]["pages"];

/** Title, description, canonical, hreflang and Open Graph for a page. `description` overrides the dictionary's. */
export function pageMetadata(lang: Locale, key: PageKey, path: string, description?: string): Metadata {
  const page: { title: string; description?: string } = getDictionary(lang).meta.pages[key];
  const text = description ?? page.description;
  return {
    title: page.title,
    ...(text && { description: text }),
    alternates: alternatesFor(lang, path),
    openGraph: {
      title: `${page.title} | ${brand.displayName}`,
      url: localizePath(lang, path),
      locale: ogLocale[lang],
      ...(text && { description: text }),
    },
  };
}
