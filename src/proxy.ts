import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "./i18n/config";

/**
 * Every page lives under /en or /th. A request without a language prefix is sent to the default
 * language. (Rewriting to a hidden /en would make the URL disagree with the route tree, which
 * confuses the client router into refetching in a loop; a redirect keeps them in step.)
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname.split("/")[1] ?? "")) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Skip Next internals and any path with a file extension (images, icons, robots.txt…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
