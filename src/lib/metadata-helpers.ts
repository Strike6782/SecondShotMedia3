import type { Metadata } from "next";
import { localizePath, type Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const OG_LOCALE: Record<Locale, string> = { nl: "nl_NL", en: "en_GB" };
const otherLocale = (locale: Locale): Locale => (locale === "nl" ? "en" : "nl");

/**
 * Absolute URLs of a page in every language, for hreflang (metadata and sitemap).
 * Visitors who search in neither Dutch nor English get the English page.
 */
export function languageAlternates(dutchPath: string): Record<string, string> {
  const nl = `${SITE_URL}${localizePath(dutchPath, "nl")}`;
  const en = `${SITE_URL}${localizePath(dutchPath, "en")}`;
  return { nl, en, "x-default": en };
}

const siteText: Record<Locale, { title: string; description: string }> = {
  nl: {
    title: "Foto en video voor events",
    description:
      "Eventfotograaf en videograaf uit Utrecht voor zakelijke events, bedrijfsfeesten, festivals en pretparken. Eerste selectie dezelfde dag, album binnen 24 uur.",
  },
  en: {
    title: "Event photography and video",
    description:
      "Event photographer and videographer in the Netherlands for corporate events, festivals and theme parks. First selection the same day, full album within 24 hours.",
  },
};

/** Site-wide defaults for the root layout of one language. */
export function buildSiteMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      template: `%s | ${SITE_NAME}`,
      default: `${SITE_NAME} | ${siteText[locale].title}`,
    },
    description: siteText[locale].description,
    openGraph: {
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      type: "website",
      images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
    },
    // Proves to OpenAI that we own this site (Second Shot Media profile in ChatGPT Business Hub).
    other: {
      "business-profile-verification": "3MTH0yayc_S_LkGvVAFcc9zcTHUm6Kdwvxp-KT38ZMk",
    },
  };
}

// Builds consistent page metadata with canonical URL, language alternates and Open Graph defaults.
export function buildPageMetadata({
  locale,
  title,
  description,
  path,
  image = "/og/home.jpg",
  absoluteTitle = false,
}: {
  locale: Locale;
  title: string;
  description: string;
  /** Dutch path of the page, also for the English version. */
  path: string;
  /** 1200x630 share image under public/. */
  image?: string;
  /** Use the title as-is, without the "| Second Shot Media" suffix. */
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${SITE_URL}${localizePath(path, locale)}`;
  // Search results cut titles at about 60 characters: long titles go without the brand name.
  const withoutSuffix = absoluteTitle || `${title} | ${SITE_NAME}`.length > 65;
  const fullTitle = withoutSuffix ? title : `${title} | ${SITE_NAME}`;
  const imageUrl = `${SITE_URL}${image}`;

  return {
    title: withoutSuffix ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[otherLocale(locale)],
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}
