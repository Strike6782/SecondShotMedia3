// Languages of the site. Dutch lives at the root, English under /en/ with its own English URLs.
// Everywhere in the code a page is identified by its Dutch path; localizePath() turns that into the
// path for the current language. A new page needs one extra line in EN_PATHS.
export const LOCALES = ["nl", "en"] as const;
export type Locale = (typeof LOCALES)[number];

/** Language tag for structured data. */
export const LANGUAGE_TAG: Record<Locale, string> = { nl: "nl-NL", en: "en" };

/** Dutch path -> English path. */
export const EN_PATHS: Record<string, string> = {
  "/": "/en/",
  "/zakelijke-evenementen/": "/en/corporate-events/",
  "/beurs-en-congresfotograaf/": "/en/trade-show-conference-photographer/",
  "/fotograaf-utrecht/": "/en/photographer-utrecht/",
  "/videograaf-utrecht/": "/en/videographer-utrecht/",
  "/aftermovie-laten-maken/": "/en/event-aftermovie/",
  "/fpv-drone/": "/en/fpv-drone/",
  "/festivals/": "/en/festivals/",
  "/pretparken/": "/en/theme-parks/",
  "/indoor-leisure-fotograaf-videograaf/": "/en/indoor-leisure-photographer-videographer/",
  "/werk/wots-2026-jaarbeurs-utrecht/": "/en/work/wots-2026-jaarbeurs-utrecht/",
  "/fotograaf-videograaf-inhuren/": "/en/hire-event-photographer-videographer/",
  "/werkwijze/": "/en/how-we-work/",
  "/over-en-contact/": "/en/about-and-contact/",
  "/werkgebied/": "/en/service-area/",
  "/werken-bij/": "/en/work-with-us/",
  "/algemene-voorwaarden/": "/en/terms-and-conditions/",
  "/privacy/": "/en/privacy/",
};

const NL_PATHS = Object.fromEntries(Object.entries(EN_PATHS).map(([nl, en]) => [en, nl]));

// City pages: /evenementen-fotograaf-videograaf-den-haag/ <-> /en/event-photographer-videographer-the-hague/
const NL_CITY_PREFIX = "/evenementen-fotograaf-videograaf-";
const EN_CITY_PREFIX = "/en/event-photographer-videographer-";
const EN_CITY_SLUGS: Record<string, string> = { "den-haag": "the-hague" };
const EN_CITY_NAMES: Record<string, string> = { "den-haag": "The Hague" };

/** City name in the given language, e.g. "Den Haag" / "The Hague". */
export function localizeCityName(slug: string, name: string, locale: Locale): string {
  return locale === "en" ? (EN_CITY_NAMES[slug] ?? name) : name;
}

function findEnglishPath(dutchPath: string): string | undefined {
  if (EN_PATHS[dutchPath]) return EN_PATHS[dutchPath];
  if (!dutchPath.startsWith(NL_CITY_PREFIX)) return undefined;
  const slug = dutchPath.slice(NL_CITY_PREFIX.length, -1);
  return `${EN_CITY_PREFIX}${EN_CITY_SLUGS[slug] ?? slug}/`;
}

function findDutchPath(englishPath: string): string | undefined {
  if (NL_PATHS[englishPath]) return NL_PATHS[englishPath];
  if (!englishPath.startsWith(EN_CITY_PREFIX)) return undefined;
  const slug = englishPath.slice(EN_CITY_PREFIX.length, -1);
  const dutchSlug = Object.entries(EN_CITY_SLUGS).find(([, en]) => en === slug)?.[0] ?? slug;
  return `${NL_CITY_PREFIX}${dutchSlug}/`;
}

/** Turns a Dutch path (optionally with #hash) into the path for the given language. */
export function localizePath(dutchPath: string, locale: Locale): string {
  if (locale === "nl" || dutchPath.startsWith("#")) return dutchPath;
  const [path, hash] = dutchPath.split("#");
  const english = findEnglishPath(path);
  // Fails the build instead of sending English visitors to a missing page.
  if (!english) throw new Error(`Geen Engelse pagina voor ${path}: voeg die toe aan EN_PATHS in src/lib/i18n.ts`);
  return hash ? `${english}#${hash}` : english;
}

/** The Dutch path of an existing page in either language, or undefined if there is no such page. */
export function getDutchPath(pathname: string, citySlugs: Set<string>): string | undefined {
  const dutch = pathname.startsWith("/en/") ? findDutchPath(pathname) : pathname;
  if (!dutch) return undefined;
  const exists = dutch.startsWith(NL_CITY_PREFIX)
    ? citySlugs.has(dutch.slice(NL_CITY_PREFIX.length, -1))
    : Object.hasOwn(EN_PATHS, dutch);
  // The second check rejects mixed addresses, such as the Dutch city name in an English path.
  return exists && (dutch === pathname || findEnglishPath(dutch) === pathname) ? dutch : undefined;
}

/** The same page in the other language, for the language switch. Unknown pages lead to the homepage. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const found = target === "en" ? findEnglishPath(path) : findDutchPath(path);
  return found ?? localizePath("/", target);
}
