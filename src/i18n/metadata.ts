import type { Metadata } from "next";
import { brand, heroImage } from "@/data/studio-content";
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

interface Social {
  /** Full title, brand included: the title template does not apply to social cards. */
  title: string;
  description: string;
  image?: { url: string; width?: number; height?: number; alt: string };
}

/**
 * Open Graph and Twitter card for a page. Next replaces these objects whole instead of merging them
 * with the layout's, so every page has to send the complete set or it loses its preview image.
 */
export function socialMetadata(
  lang: Locale,
  path: string,
  { title, description, image = { url: "/images/og.jpg", width: 1200, height: 630, alt: heroImage.alt } }: Social,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: brand.displayName,
      title,
      description,
      url: localizePath(lang, path),
      locale: ogLocale[lang],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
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
    ...socialMetadata(lang, path, {
      title: `${page.title} | ${brand.displayName}`,
      description: text ?? getDictionary(lang).meta.description,
    }),
  };
}
