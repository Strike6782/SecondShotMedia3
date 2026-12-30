import * as englishGuide from "@/lib/en/guide-content";
import * as englishPages from "@/lib/en/page-content";
import * as dutchGuide from "@/lib/guide-content";
import type { Locale } from "@/lib/i18n";
import * as dutchPages from "@/lib/page-content";

/** Copy from page-content.ts in the given language. TypeScript fails the build if English misses a part. */
export function getPageContent(locale: Locale): typeof dutchPages {
  return locale === "en" ? englishPages : dutchPages;
}

/** The guide for organisers in the given language. */
export function getGuide(locale: Locale): typeof dutchGuide.guide {
  return locale === "en" ? englishGuide.guide : dutchGuide.guide;
}
