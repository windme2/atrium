import { NextResponse, type NextRequest } from "next/server";
import { projects } from "./data/studio-content";
import { defaultLocale, hasLocale } from "./i18n/config";

const projectIds = new Set(projects.map(project => project.id));

/**
 * Every page lives under /en or /th. A request without a language prefix is sent to the default
 * language. (Rewriting to a hidden /en would make the URL disagree with the route tree, which
 * confuses the client router into refetching in a loop; a redirect keeps them in step.)
 *
 * Unknown project slugs are caught here too. The project page streams, so by the time it calls
 * notFound() the 200 status has been sent; rewriting to the prerendered not-found page keeps the 404.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, lang = "", section, slug, ...rest] = pathname.split("/");
  const url = request.nextUrl.clone();

  if (hasLocale(lang)) {
    if (section !== "projects" || !slug || rest.length > 0 || projectIds.has(slug)) return NextResponse.next();
    url.pathname = `/${lang}/404`;
    return NextResponse.rewrite(url);
  }

  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Skip Next internals and any path with a file extension (images, icons, robots.txt…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
