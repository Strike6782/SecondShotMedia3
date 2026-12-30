import { getBranches, type BranchConfig } from "@/lib/branches";
import { getCities } from "@/lib/cities";
import { LANGUAGE_TAG, localizeCityName, localizePath, type Locale } from "@/lib/i18n";
import { getServicePages } from "@/lib/services";
import type { BreadcrumbItem, FaqItem } from "@/lib/types";
import {
  AGENCY_DEFINITION,
  AGENCY_DEFINITION_EN,
  BTW_ID,
  BUSINESS_CITY,
  BUSINESS_COUNTRY,
  BUSINESS_POSTAL_CODE,
  BUSINESS_STREET,
  CONTACT_EMAIL,
  CONTACT_GOOGLE,
  CONTACT_INSTAGRAM,
  CONTACT_LINKEDIN,
  KVK,
  SITE_LOGO,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_TAGLINE_EN,
  SITE_URL,
} from "@/lib/site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#ivan-balkenende`;
export const SERVICES_ID = `${SITE_URL}/#services`;

const KNOWS_ABOUT: Record<Locale, string[]> = {
  nl: [
    "Eventfotografie",
    "Eventvideografie",
    "Beursfotografie",
    "Congresfotografie",
    "Bedrijfsfeesten",
    "Festivalfotografie",
    "Aftermovies",
    "FPV-drone",
    "Social media content",
    "Pretparken",
    "Indoor speelhallen",
    "Experience centers",
    "Leisurefotografie",
  ],
  en: [
    "Event photography",
    "Event videography",
    "Trade show photography",
    "Conference photography",
    "Corporate events",
    "Festival photography",
    "Aftermovies",
    "FPV drone",
    "Social media content",
    "Theme parks",
    "Indoor play centres",
    "Experience centres",
    "Leisure photography",
  ],
};

const text = {
  nl: {
    serviceType: "Fotografie en videografie",
    country: "Nederland",
    province: "Provincie Utrecht",
    catalog: "Diensten Second Shot Media",
    definition: AGENCY_DEFINITION,
    tagline: SITE_TAGLINE,
    jobTitle: "Oprichter, fotograaf en videograaf",
    credential: "EU-dronevliegbewijs",
    person:
      "Oprichter van Second Shot Media. Fotograaf en videograaf met ervaring op meer dan 220 events, van stadsfeesten tot internationale events met 50.000 bezoekers.",
  },
  en: {
    serviceType: "Photography and videography",
    country: "Netherlands",
    province: "Province of Utrecht",
    catalog: "Second Shot Media services",
    definition: AGENCY_DEFINITION_EN,
    tagline: SITE_TAGLINE_EN,
    jobTitle: "Founder, photographer and videographer",
    credential: "EU drone certificate",
    person:
      "Founder of Second Shot Media. Photographer and videographer with experience at more than 220 events, from city festivals to international events with 50,000 visitors.",
  },
} satisfies Record<Locale, Record<string, string>>;

function serviceNode(branch: BranchConfig, locale: Locale) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${branch.href}#service`,
    name: branch.title,
    alternateName: branch.seoTitle,
    description: branch.seoDescription,
    serviceType: text[locale].serviceType,
    url: `${SITE_URL}${branch.href}`,
    image: `${SITE_URL}${branch.heroImage}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: text[locale].country },
  };
}

// Global Organization + WebSite + Person + Service catalog for layout JSON-LD.
export function buildGlobalSchemaGraph(locale: Locale) {
  const t = text[locale];
  const services = [...getBranches(locale), ...getServicePages(locale)];
  const cityAreas = getCities().map((city) => ({
    "@type": "City",
    name: localizeCityName(city.slug, city.name, locale),
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
        "@id": ORG_ID,
        name: SITE_NAME,
        url: SITE_URL,
        image: `${SITE_URL}/og/home.jpg`,
        logo: SITE_LOGO,
        description: t.definition,
        slogan: t.tagline,
        founder: { "@id": PERSON_ID },
        email: CONTACT_EMAIL,
        vatID: BTW_ID,
        identifier: { "@type": "PropertyValue", propertyID: "KvK", value: KVK },
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_STREET,
          postalCode: BUSINESS_POSTAL_CODE,
          addressLocality: BUSINESS_CITY,
          addressRegion: "Utrecht",
          addressCountry: BUSINESS_COUNTRY,
        },
        hasMap: CONTACT_GOOGLE,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: CONTACT_EMAIL,
          url: `${SITE_URL}${localizePath("/over-en-contact/", locale)}`,
          availableLanguage: ["nl", "en"],
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: t.province },
          { "@type": "Country", name: text[locale].country },
          ...cityAreas,
        ],
        knowsAbout: KNOWS_ABOUT[locale],
        sameAs: [CONTACT_INSTAGRAM, CONTACT_LINKEDIN, CONTACT_GOOGLE],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          "@id": SERVICES_ID,
          name: t.catalog,
          itemListElement: services.map((branch) => ({
            "@type": "Offer",
            itemOffered: { "@id": `${SITE_URL}${branch.href}#service` },
          })),
        },
      },
      ...services.map((service) => serviceNode(service, locale)),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description: t.definition,
        publisher: { "@id": ORG_ID },
        inLanguage: Object.values(LANGUAGE_TAG),
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Ivan Balkenende",
        jobTitle: t.jobTitle,
        hasCredential: ["A1/A3", "A2"].map((category) => ({
          "@type": "EducationalOccupationalCredential",
          name: `${t.credential} ${category}`,
        })),
        description: t.person,
        image: `${SITE_URL}/images/ivan-portret.jpg`,
        worksFor: { "@id": ORG_ID },
        url: `${SITE_URL}${localizePath("/over-en-contact/", locale)}`,
        knowsAbout: KNOWS_ABOUT[locale],
        sameAs: [CONTACT_LINKEDIN],
      },
    ],
  };
}

// BreadcrumbList JSON-LD from page breadcrumbs.
export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

// FAQPage JSON-LD matching visible FAQ HTML.
export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

// Combines page-level breadcrumb, FAQ and optional extra nodes.
export function buildPageSchemaGraph({
  breadcrumbs,
  faqs,
  extra = [],
}: {
  breadcrumbs: BreadcrumbItem[];
  faqs?: FaqItem[];
  extra?: Record<string, unknown>[];
}) {
  const graph: Record<string, unknown>[] = [buildBreadcrumbSchema(breadcrumbs), ...extra];
  if (faqs && faqs.length > 0) {
    graph.push(buildFaqSchema(faqs));
  }
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
