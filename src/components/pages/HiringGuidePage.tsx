import { Hero } from "@/components/layout/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContentSections } from "@/components/seo/ContentSections";
import { FaqSection } from "@/components/seo/FaqSection";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { LANGUAGE_TAG, localizePath, type Locale } from "@/lib/i18n";
import { getGuide } from "@/lib/localized-content";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { ORG_ID } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { ui } from "@/lib/ui";

const path = "/fotograaf-videograaf-inhuren/";

const nl = {
  seoTitle: "Fotograaf of videograaf inhuren voor een event: waar let u op?",
  seoDescription:
    "Fotograaf of videograaf inhuren voor uw event? Zeven vragen om vooraf te stellen, wat de prijs bepaalt en een checklist voor uw briefing.",
  published: "2026-12-28",
  breadcrumb: "Fotograaf of videograaf inhuren",
  heroTitle: "Fotograaf of videograaf inhuren: waar let u op?",
  heroSubtitle:
    "Een praktische gids voor organisatoren van events, beurzen en dagjes uit. Met vragen om vooraf te stellen en een checklist voor uw briefing.",
  heroAlt: "Volle zaal tijdens een netwerkborrel",
  checklistTitle: "Checklist voor uw briefing",
  links: [
    { label: "Zakelijke events en bedrijfsfeesten", path: "/zakelijke-evenementen/" },
    { label: "Speelhallen, experience centers en indoor leisure", path: "/indoor-leisure-fotograaf-videograaf/" },
    { label: "Zo werken wij", path: "/werkwijze/" },
  ],
};

const en: typeof nl = {
  seoTitle: "How to hire an event photographer or videographer",
  seoDescription:
    "Hiring a photographer or videographer for your event? Seven questions to ask in advance, what determines the price and a checklist for your briefing.",
  published: "2026-12-30",
  breadcrumb: "Hiring a photographer or videographer",
  heroTitle: "How to hire an event photographer or videographer",
  heroSubtitle:
    "A practical guide for organisers of events, trade shows and days out. With questions to ask in advance and a checklist for your briefing.",
  heroAlt: "Full room during networking drinks",
  checklistTitle: "Checklist for your briefing",
  links: [
    { label: "Corporate events and company parties", path: "/zakelijke-evenementen/" },
    { label: "Play centres, experience centres and indoor leisure", path: "/indoor-leisure-fotograaf-videograaf/" },
    { label: "How we work", path: "/werkwijze/" },
  ],
};

const text: Record<Locale, typeof nl> = { nl, en };

export function hiringGuideMetadata(locale: Locale) {
  const { seoTitle, seoDescription } = text[locale];
  return buildPageMetadata({
    locale,
    title: seoTitle,
    description: seoDescription,
    path,
    image: "/og/werkwijze.jpg",
    absoluteTitle: true,
  });
}

export function HiringGuidePage({ locale }: { locale: Locale }) {
  const t = text[locale];
  const guide = getGuide(locale);
  const localPath = localizePath(path, locale);

  return (
    <div className="flex flex-col">
      <PageStructuredData
        breadcrumbs={[
          { name: ui[locale].home, href: localizePath("/", locale) },
          { name: t.breadcrumb, href: localPath },
        ]}
        faqs={guide.faqs}
        extra={[
          {
            "@type": "Article",
            headline: t.seoTitle,
            description: t.seoDescription,
            url: `${SITE_URL}${localPath}`,
            image: `${SITE_URL}/og/werkwijze.jpg`,
            datePublished: t.published,
            dateModified: t.published,
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            inLanguage: LANGUAGE_TAG[locale],
          },
        ]}
      />

      <Hero
        locale={locale}
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        image="/gallery/zakelijk/Nico-Campus-2026---Second-Shot-Media-158.jpg"
        imageAlt={t.heroAlt}
      />

      <div className="container max-w-screen-2xl space-y-20 py-20 md:py-28">
        <ContentSections sections={guide.sections} />

        <section className="grid gap-8 bg-muted p-8 md:grid-cols-12 md:p-12" aria-labelledby="checklist-heading">
          <h2 id="checklist-heading" className="heading text-3xl md:col-span-5">
            {t.checklistTitle}
          </h2>
          <ul className="list-disc space-y-3 pl-5 text-lg leading-relaxed md:col-span-7">
            {guide.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <RelatedLinks
          title={ui[locale].relatedTitle}
          links={t.links.map((link) => ({ label: link.label, href: localizePath(link.path, locale) }))}
        />
        <FaqSection locale={locale} items={guide.faqs} />
      </div>

      <CtaBand locale={locale} />
    </div>
  );
}
