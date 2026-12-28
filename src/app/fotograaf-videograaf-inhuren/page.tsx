import { Hero } from "@/components/layout/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContentSections } from "@/components/seo/ContentSections";
import { FaqSection } from "@/components/seo/FaqSection";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { guide } from "@/lib/guide-content";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { ORG_ID } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

const path = "/fotograaf-videograaf-inhuren/";
const title = "Fotograaf of videograaf inhuren voor een event: waar let u op?";
const description =
  "Fotograaf of videograaf inhuren voor uw event? Zeven vragen om vooraf te stellen, wat de prijs bepaalt en een checklist voor uw briefing.";

export const metadata = buildPageMetadata({ title, description, path, image: "/og/werkwijze.jpg", absoluteTitle: true });

export default function InhurenPage() {
  return (
    <div className="flex flex-col">
      <PageStructuredData
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Fotograaf of videograaf inhuren", href: path },
        ]}
        faqs={guide.faqs}
        extra={[
          {
            "@type": "Article",
            headline: title,
            description,
            url: `${SITE_URL}${path}`,
            image: `${SITE_URL}/og/werkwijze.jpg`,
            datePublished: "2026-12-28",
            dateModified: "2026-12-28",
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            inLanguage: "nl-NL",
          },
        ]}
      />

      <Hero
        title="Fotograaf of videograaf inhuren: waar let u op?"
        subtitle="Een praktische gids voor organisatoren van events, beurzen en dagjes uit. Met vragen om vooraf te stellen en een checklist voor uw briefing."
        image="/gallery/zakelijk/Nico-Campus-2026---Second-Shot-Media-158.jpg"
        imageAlt="Volle zaal tijdens een netwerkborrel"
      />

      <div className="container max-w-screen-2xl space-y-20 py-20 md:py-28">
        <ContentSections sections={guide.sections} />

        <section className="grid gap-8 bg-muted p-8 md:grid-cols-12 md:p-12" aria-labelledby="checklist-heading">
          <h2 id="checklist-heading" className="heading text-3xl md:col-span-5">
            Checklist voor uw briefing
          </h2>
          <ul className="list-disc space-y-3 pl-5 text-lg leading-relaxed md:col-span-7">
            {guide.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <RelatedLinks
          links={[
            { label: "Zakelijke events en bedrijfsfeesten", href: "/zakelijke-evenementen/" },
            { label: "Speelhallen, experience centers en indoor leisure", href: "/indoor-leisure-fotograaf-videograaf/" },
            { label: "Zo werken wij", href: "/werkwijze/" },
          ]}
        />
        <FaqSection items={guide.faqs} />
      </div>

      <CtaBand />
    </div>
  );
}
