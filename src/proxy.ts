import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/content/services";

const known = new Set(services.map((s) => s.slug));

/**
 * With Cache Components, a notFound() inside the page streams after a 200.
 * Return a real 404 for unknown service slugs so search engines don't see soft 404s.
 */
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (process.env.MAINTENANCE_MODE === "true" && pathname !== "/maintenance") {
    return NextResponse.rewrite(new URL("/maintenance", request.url), { status: 503 });
  }

  const slug = pathname.split("/")[2];
  if (slug && !known.has(slug)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
