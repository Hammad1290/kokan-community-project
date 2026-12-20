import { NextRequest, NextResponse } from "next/server";

function normalizeHost(raw?: string | null): string {
  if (!raw) return "";
  return raw
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/:\d+$/, "");
}

const STATIC_EXT_RE =
  /\.(?:ico|png|jpg|jpeg|svg|webp|gif|css|js|map|txt|xml|json|woff|woff2|ttf|otf)$/i;

/**
 * Multi-domain host routing (Next.js 16 Proxy convention):
 *
 * - On `VERIFY_DOMAIN` (e.g. `verify.abc.com`):
 *     Serves ONLY `/verifycard` (rewritten cleanly at `/`) plus
 *     `/api/public/verify` and `/api/public/settings`.
 *     All website, login, dashboard, and other API routes return 404.
 *
 * - On `PORTAL_DOMAIN` (e.g. `xyz.com` and `www.xyz.com`):
 *     Serves the full website and staff portal, while hiding `/verifycard` (404).
 *
 * - On any other host (e.g. `localhost` or free `*.vercel.app` while testing):
 *     All routes work normally including `/verifycard`.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico" ||
    STATIC_EXT_RE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const host = normalizeHost(
    req.headers.get("x-forwarded-host") || req.headers.get("host"),
  );
  const portalDomain = normalizeHost(process.env.PORTAL_DOMAIN);
  const verifyDomain = normalizeHost(process.env.VERIFY_DOMAIN);

  // 1. Verify-only subdomain (e.g. verify.abc.com)
  if (verifyDomain && host === verifyDomain) {
    if (
      pathname === "/api/public/verify" ||
      pathname === "/api/public/settings"
    ) {
      return NextResponse.next();
    }
    if (pathname === "/") {
      const url = req.nextUrl.clone();
      url.pathname = "/verifycard";
      return NextResponse.rewrite(url);
    }
    if (pathname === "/verifycard") {
      return NextResponse.next();
    }
    return new NextResponse("Not Found", { status: 404 });
  }

  // 2. Main website + portal domain (e.g. xyz.com / www.xyz.com)
  if (
    portalDomain &&
    (host === portalDomain || host === `www.${portalDomain}`)
  ) {
    if (pathname === "/verifycard" || pathname.startsWith("/verifycard/")) {
      return new NextResponse("Not Found", { status: 404 });
    }
    if (
      verifyDomain &&
      verifyDomain !== portalDomain &&
      pathname === "/api/public/verify"
    ) {
      return new NextResponse("Not Found", { status: 404 });
    }
  }

  // 3. Localhost / free *.vercel.app testing — allow all routes
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
