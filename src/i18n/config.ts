/** Supported languages. Every URL carries its language: /en/… and /th/…; English is the default. */
export const locales = ["en", "th"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/**
 * Turns an app path into the URL for a language: "/studio" becomes "/en/studio" or "/th/studio".
 * Pure hashes ("#spaces") stay as they are, and "/#top" becomes "/th#top".
 */
export function localizePath(lang: Locale, path: string): string {
  if (path.startsWith("#")) return path;
  return `/${lang}${path.replace(/^\/(?=[#?]|$)/, "")}`;
}

/** The same page in another language, from the pathname the browser sees. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const segments = pathname.split("/");
  const bare = hasLocale(segments[1] ?? "") ? "/" + segments.slice(2).join("/") : pathname;
  return localizePath(to, bare === "" ? "/" : bare);
}

/** Fills {placeholders} in a dictionary string. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
