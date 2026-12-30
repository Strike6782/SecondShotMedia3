import type { MetadataRoute } from "next";
import { getBranches } from "@/lib/branches";
import { getCities, getCityPath } from "@/lib/cities";
import { getCityContent } from "@/lib/cities-content";
import { getGalleryImagesForBranch } from "@/lib/gallery";
import { localizePath } from "@/lib/i18n";
import { languageAlternates } from "@/lib/metadata-helpers";
import { getServicePages } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { WOTS_PHOTOS } from "@/lib/work";

// Date of the last real content change per page (Dutch path). Google ignores these dates when they change with every
// deploy, so only update one when the page itself changed.
const PAGES: Record<string, string> = {
  "/": "2026-12-29",
  "/zakelijke-evenementen/": "2026-12-29",
  "/beurs-en-congresfotograaf/": "2026-12-29",
  "/fotograaf-utrecht/": "2026-12-30",
  "/videograaf-utrecht/": "2026-12-30",
  "/aftermovie-laten-maken/": "2026-12-28",
  "/fpv-drone/": "2026-12-28",
  "/festivals/": "2026-12-28",
  "/pretparken/": "2026-12-29",
  "/indoor-leisure-fotograaf-videograaf/": "2026-12-29",
  "/werk/wots-2026-jaarbeurs-utrecht/": "2026-12-28",
  "/fotograaf-videograaf-inhuren/": "2026-12-28",
  "/werkwijze/": "2026-12-04",
  "/over-en-contact/": "2026-12-29",
  "/werkgebied/": "2026-10-21",
  "/werken-bij/": "2026-10-30",
  "/algemene-voorwaarden/": "2026-10-21",
  "/privacy/": "2026-12-30",
};

const CITIES_UPDATED = "2026-12-28";
// Cities whose own texts changed later than that.
const CITY_UPDATES: Record<string, string> = { utrecht: "2026-12-30" };

// The English pages went online on this date. Raise it when English texts change.
const ENGLISH_UPDATED = "2026-12-30";

const imageUrl = (src: string) => encodeURI(`${SITE_URL}${src}`);

type Page = { path: string; lastModified: string; images: string[] };

// Pages with their photos, so image search finds the portfolio too. Every page is listed in Dutch and in
// English, and each entry names both versions (hreflang).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const images: Record<string, string[]> = {
    "/werk/wots-2026-jaarbeurs-utrecht/": WOTS_PHOTOS.map((photo) => `/gallery/${photo}`),
  };
  for (const branch of getBranches("nl")) {
    const photos = await getGalleryImagesForBranch(branch.slug, "nl");
    images[branch.href] = [branch.heroImage, ...photos.map((photo) => photo.src)];
  }
  for (const service of getServicePages("nl")) {
    images[service.href] = [service.heroImage, ...service.photos.map((photo) => `/gallery/${photo}`)];
  }

  const pages: Page[] = Object.entries(PAGES).map(([path, lastModified]) => ({
    path,
    lastModified,
    images: [...new Set(images[path] ?? [])].sort().map(imageUrl),
  }));

  const cities: Page[] = getCities().map((city) => ({
    path: getCityPath(city.slug),
    lastModified: CITY_UPDATES[city.slug] ?? CITIES_UPDATED,
    images: (getCityContent(city.slug, "nl")?.work?.photos ?? []).map((photo) => imageUrl(`/gallery/${photo}`)),
  }));

  return (["nl", "en"] as const).flatMap((locale) =>
    [...pages, ...cities].map(({ path, lastModified, images }) => ({
      url: `${SITE_URL}${localizePath(path, locale)}`,
      lastModified: locale === "en" ? ENGLISH_UPDATED : lastModified,
      images,
      alternates: { languages: languageAlternates(path) },
    }))
  );
}
