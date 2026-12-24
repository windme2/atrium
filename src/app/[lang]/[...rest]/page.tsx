import { notFound } from "next/navigation";

/**
 * Catch-all so unknown URLs (/nope, /th/nope) render the localized not-found page inside the
 * language layout instead of Next's bare default.
 */
export function generateStaticParams() {
  return [{ rest: ["404"] }];
}

export default function CatchAll() {
  notFound();
}
