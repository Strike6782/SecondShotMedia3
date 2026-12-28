import type { MetadataRoute } from "next";
import { getCities, getCityPath } from "@/lib/cities";
import { getCityContent } from "@/lib/cities-content";
import { SITE_URL } from "@/lib/site";

// Date of the last real content change per page. Google ignores these dates when they change with every
// deploy, so only update one when the page itself changed.
const PAGES: Record<string, string> = {
  "/": "2026-12-28",
  "/zakelijke-evenementen/": "2026-12-28",
  "/beurs-en-congresfotograaf/": "2026-12-28",
  "/aftermovie-laten-maken/": "2026-12-28",
  "/fpv-drone/": "2026-12-28",
  "/festivals/": "2026-12-28",
  "/pretparken/": "2026-12-28",
  "/werkwijze/": "2026-12-04",
  "/over-en-contact/": "2026-12-23",
  "/werkgebied/": "2026-10-21",
  "/werken-bij/": "2026-10-30",
  "/algemene-voorwaarden/": "2026-10-21",
};

// City pages with own work were extended in December 2026; the others still have the shared text.
const CITIES_WITH_WORK = "2026-12-28";
const OTHER_CITIES = "2026-10-21";

export default function sitemap(): MetadataRoute.Sitemap {
  const cities = getCities().map((city): [string, string] => [
    getCityPath(city.slug),
    getCityContent(city.slug)?.work ? CITIES_WITH_WORK : OTHER_CITIES,
  ]);

  return [...Object.entries(PAGES), ...cities].map(([path, lastModified]) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }));
}
