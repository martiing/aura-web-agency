import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["bg", "en"];
const defaultLocale = "bg";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|opengraph-image|apple-icon|icon|.*\\..*).*)"],
};
