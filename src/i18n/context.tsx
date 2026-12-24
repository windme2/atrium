"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { crops, type CropId } from "@/data/studio-content";
import type { Content } from "./content";
import { localizePath, type Locale } from "./config";
import type { Dictionary } from "./dictionaries";

export interface LocaleValue {
  lang: Locale;
  t: Dictionary;
  c: Content;
  /** Localized caption (and alt text) for an image crop. */
  caption: (id: CropId) => string;
  /** Prefixes an app path with the current language: "/studio" → "/th/studio" in Thai. */
  href: (path: string) => string;
}

const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ lang, t, c, children }: { lang: Locale; t: Dictionary; c: Content; children: ReactNode }) {
  const value = useMemo<LocaleValue>(
    () => ({ lang, t, c, href: path => localizePath(lang, path), caption: id => c.captions[id] ?? crops[id].caption }),
    [lang, t, c],
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("Missing locale provider");
  return value;
}
