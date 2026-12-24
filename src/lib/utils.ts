/** Small shared helpers that are not about motion. */

export const cn = (...parts: Array<string | false | null | undefined>): string => parts.filter(Boolean).join(" ");

/** Desktop column count after the full-width cover. */
export const galleryCols = (details: number): 2 | 3 => (details === 4 ? 2 : 3);

/** Give the cover and any detail alone in the final row the full row width. */
export function galleryItemSpan(index: number, itemCount: number, threeColumnsOnDesktop: boolean) {
  if (index === 0) return cn("col-span-2", threeColumnsOnDesktop && "md:col-span-3");
  if (index !== itemCount - 1) return "";

  const details = itemCount - 1;
  return cn(details % 2 === 1 && "col-span-2", threeColumnsOnDesktop && (details % 3 === 1 ? "md:col-span-3" : "md:col-span-1"));
}
