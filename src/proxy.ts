import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LOCALE_COOKIE = "cd_locale";
const BOT_UA_RE =
  /googlebot|bingbot|yandex|duckduckbot|slurp|baiduspider|facebookexternalhit|twitterbot|whatsapp|linkedinbot|applebot|semrushbot|ahrefsbot/i;

function detectCountry(req: NextRequest): string {
  const raw =
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    req.headers.get("cloudfront-viewer-country") ||
    req.headers.get("x-country-code") ||
    "";
  return raw.trim().toUpperCase();
}

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const hostname = req.headers.get("host") || "";

  // Subdomain rewrite for growth.*
  if (hostname.startsWith("growth.")) {
    url.pathname = url.pathname === "/" ? "/growth" : `/growth${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  // Explicit query override (?lang=id or ?lang=en) for easy testing & sharing
  const langParam = url.searchParams.get("lang")?.toLowerCase();
  if (langParam === "id" || langParam === "en") {
    const res = NextResponse.next();
    res.cookies.set(LOCALE_COOKIE, langParam, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return res;
  }

  const ua = req.headers.get("user-agent") || "";
  if (BOT_UA_RE.test(ua)) {
    return NextResponse.next();
  }

  // Set default locale from IP country on first visit (never override manual choice)
  const savedLocale = req.cookies.get(LOCALE_COOKIE)?.value;
  if (!savedLocale) {
    const country = detectCountry(req);
    const detected = country === "ID" ? "id" : "en";
    const res = NextResponse.next();
    res.cookies.set(LOCALE_COOKIE, detected, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|apple-icon|opengraph-image|robots.txt|sitemap.xml|rss.xml|llms.txt|manifest.webmanifest).*)",
  ],
};
