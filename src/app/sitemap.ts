import type { MetadataRoute } from "next";
import { branches } from "@/lib/branches";
import { getCities, getCityPath } from "@/lib/cities";
import { getCityContent } from "@/lib/cities-content";
import { getGalleryImagesForBranch } from "@/lib/gallery";
import { servicePages } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { WOTS_PHOTOS } from "@/lib/work";

// Date of the last real content change per page. Google ignores these dates when they change with every
// deploy, so only update one when the page itself changed.
const PAGES: Record<string, string> = {
  "/": "2026-12-29",
  "/zakelijke-evenementen/": "2026-12-29",
  "/beurs-en-congresfotograaf/": "2026-12-29",
  "/fotograaf-utrecht/": "2026-12-29",
  "/videograaf-utrecht/": "2026-12-29",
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
};

const CITIES_UPDATED = "2026-12-28";

const imageUrl = (src: string) => encodeURI(`${SITE_URL}${src}`);

// Pages with their photos, so image search finds the portfolio too.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const images: Record<string, string[]> = {
    "/werk/wots-2026-jaarbeurs-utrecht/": WOTS_PHOTOS.map((photo) => `/gallery/${photo}`),
  };
  for (const branch of branches) {
    const photos = await getGalleryImagesForBranch(branch.slug);
    images[branch.href] = [branch.heroImage, ...photos.map((photo) => photo.src)];
  }
  for (const service of servicePages) {
    images[service.href] = [service.heroImage, ...service.photos.map((photo) => `/gallery/${photo}`)];
  }

  const pages = Object.entries(PAGES).map(([path, lastModified]) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    images: [...new Set(images[path] ?? [])].sort().map(imageUrl),
  }));

  const cities = getCities().map((city) => ({
    url: `${SITE_URL}${getCityPath(city.slug)}`,
    lastModified: CITIES_UPDATED,
    images: (getCityContent(city.slug)?.work?.photos ?? []).map((photo) => imageUrl(`/gallery/${photo}`)),
  }));

  return [...pages, ...cities];
}
