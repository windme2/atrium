import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { crops, type CropId } from "@/data/studio-content";
import { getContent } from "./content";
import { getDictionary } from "./dictionaries";
import { hasLocale, localizePath } from "./config";

/** Locale, dictionary, localized long-form content and a path helper for the current request. */
export async function getLocale() {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return {
    lang: value,
    t: getDictionary(value),
    c: getContent(value),
    href: (path: string) => localizePath(value, path),
    caption: (id: CropId) => getContent(value).captions[id] ?? crops[id].caption,
  };
}

export type ServerLocale = Awaited<ReturnType<typeof getLocale>>;
