import { NextResponse, type NextRequest } from "next/server";

/**
 * English is served at "/" (rewritten to the internal /en route) and French at
 * "/fr". A request for "/en…" is redirected to the clean URL so each page has
 * one address.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Generated share images keep their internal /<locale>/opengraph-image URL.
  if (pathname.includes("/opengraph-image")) return NextResponse.next();

  if (pathname === "/fr" || pathname.startsWith("/fr/")) return NextResponse.next();

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = req.nextUrl.clone();
  url.pathname = `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and files with an extension (icon.svg, images…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
