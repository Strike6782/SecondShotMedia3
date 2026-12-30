import { NextResponse, type NextRequest } from "next/server";
import { prefersMarkdown } from "@/lib/accept";
import { getDutchPath } from "@/lib/i18n";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

// AI agents can ask for a page as Markdown (Accept: text/markdown). This hands them the version that
// scripts/build-markdown.mjs made, or a Markdown 404. All other requests skip this file: see config below.

// From steden.txt, filled in by next.config.ts.
const citySlugs = new Set((process.env.CITY_SLUGS ?? "").split("|"));

const headers = {
  "Content-Type": "text/markdown; charset=utf-8",
  Vary: "Accept",
};

const notFound = `# 404: pagina niet gevonden / page not found

Deze pagina bestaat niet op ${SITE_URL}. This page does not exist on ${SITE_URL}.

- [Overzicht voor AI-assistenten / overview for AI assistants](${SITE_URL}/llms.txt)
- [Sitemap](${SITE_URL}/sitemap.xml)
- [Homepage (Nederlands)](${SITE_URL}/)
- [Homepage (English)](${SITE_URL}/en/)
- Contact: ${CONTACT_EMAIL}
`;

export function proxy(request: NextRequest) {
  const isRead = request.method === "GET" || request.method === "HEAD";
  if (!isRead || !prefersMarkdown(request.headers.get("accept"))) return NextResponse.next();

  const { pathname } = request.nextUrl;
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (!getDutchPath(path, citySlugs)) return new NextResponse(notFound, { status: 404, headers });

  const file = path === "/" ? "index" : path.slice(1, -1);
  return NextResponse.rewrite(new URL(`/_md/${file}.md`, request.url), {
    headers: { ...headers, Link: `<${SITE_URL}${path}>; rel="canonical"` },
  });
}

export const config = {
  matcher: [
    {
      // Pages only: no files (anything with a dot), API or Next.js internals.
      source: "/((?!api/|_next/|_vercel/|.*\\..*).*)",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
  ],
};
