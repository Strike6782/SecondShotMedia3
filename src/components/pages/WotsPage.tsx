import Image from "next/image";
import { Gallery } from "@/components/gallery/Gallery";
import { VideoGrid } from "@/components/gallery/VideoGrid";
import { Hero } from "@/components/layout/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { getGalleryImagesByPath } from "@/lib/gallery";
import { LANGUAGE_TAG, localizePath, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getVideosByIds } from "@/lib/portfolio";
import { ORG_ID } from "@/lib/schema";
import { SITE_URL, TEAM_PHOTO } from "@/lib/site";
import { ui } from "@/lib/ui";
import { WOTS_PHOTOS } from "@/lib/work";

const path = "/werk/wots-2026-jaarbeurs-utrecht/";

const nl = {
  seoTitle: "Foto en video van vakbeurs WoTS 2026, Jaarbeurs Utrecht",
  seoDescription:
    "Zo legden wij vakbeurs WoTS 2026 vast in de Jaarbeurs Utrecht: beursvloer, sprekers en stands in foto, plus een aftermovie en een welkomstvideo.",
  heroTitle: "Vakbeurs WoTS 2026 in de Jaarbeurs Utrecht",
  heroSubtitle: "Vier beursdagen, meerdere hallen en één team. In foto en video.",
  heroAlt: "Overzicht van vakbeurs WoTS 2026 in de Jaarbeurs Utrecht",
  tradeShows: "Beurs- en congresfotografie",
  facts: [
    { label: "Event", value: "World of Industry, Technology & Science (WoTS) 2026" },
    { label: "Wanneer", value: "22 tot en met 25 september 2026" },
    { label: "Waar", value: "Jaarbeurs, Utrecht" },
    { label: "Gemaakt", value: "Fotografie, aftermovie, uitgebreide aftermovie en welkomstvideo" },
  ],
  storyTitle: "Meerdere werelden, één beeldtaal",
  story: [
    "WoTS bestaat uit drie werelden onder één dak: World of Industry, World of Electronics en World of Laboratory. Elke wereld heeft eigen exposanten en een eigen publiek. Dat verschil wilden wij laten zien, terwijl de beelden samen toch als één beurs aanvoelen.",
    "Daarom fotografeerden wij per wereld: de drukte op de vloer, gesprekken bij stands, demonstraties en sprekers met hun publiek. De foto's zijn ook per wereld geordend, zodat elke wereld zijn eigen beelden heeft.",
    "Voor video maakten wij drie producties met elk een eigen doel: een welkomstvideo voor bezoekers, een korte aftermovie voor een snelle indruk en een uitgebreide aftermovie voor wie de sfeer en inhoud van de beurs wil terugzien.",
  ],
  photosTitle: "Foto's",
  teamAlt:
    "Ivan Balkenende met een deel van het team van Second Shot Media op WoTS 2026 in de Jaarbeurs Utrecht",
  teamCaption:
    "Ivan met een deel van het team op de beurs. Iedereen werkt volgens hetzelfde draaiboek, met één aanspreekpunt voor de organisatie.",
  links: [
    { label: "Beursfotograaf en congresfotograaf", path: "/beurs-en-congresfotograaf/" },
    { label: "Videograaf in Utrecht", path: "/videograaf-utrecht/" },
    { label: "Aftermovie laten maken", path: "/aftermovie-laten-maken/" },
    { label: "Eventfotograaf en videograaf in Utrecht", path: "/evenementen-fotograaf-videograaf-utrecht/" },
  ],
  ctaTitle: "Uw beurs in beeld?",
};

const en: typeof nl = {
  seoTitle: "Photo and video of WoTS 2026 at Jaarbeurs Utrecht",
  seoDescription:
    "How we covered the WoTS 2026 trade show at Jaarbeurs Utrecht: show floor, speakers and stands in photos, plus an aftermovie and a welcome video.",
  heroTitle: "The WoTS 2026 trade show at Jaarbeurs Utrecht",
  heroSubtitle: "Four show days, several halls and one team. In photo and video.",
  heroAlt: "Overview of the WoTS 2026 trade show at Jaarbeurs Utrecht",
  tradeShows: "Trade show and conference photography",
  facts: [
    { label: "Event", value: "World of Industry, Technology & Science (WoTS) 2026" },
    { label: "When", value: "22 to 25 September 2026" },
    { label: "Where", value: "Jaarbeurs, Utrecht" },
    { label: "What we made", value: "Photography, aftermovie, extended aftermovie and welcome video" },
  ],
  storyTitle: "Several worlds, one visual style",
  story: [
    "WoTS consists of three worlds under one roof: World of Industry, World of Electronics and World of Laboratory. Each world has its own exhibitors and its own audience. We wanted to show that difference, while the images together still feel like one trade show.",
    "That is why we photographed each world separately: the bustle on the show floor, conversations at stands, demonstrations, and speakers with their audience. The photos are also sorted by world, so each world has its own images.",
    "For video we made three productions, each with its own purpose: a welcome video for visitors, a short aftermovie for a quick impression and an extended aftermovie for anyone who wants to relive the atmosphere and content of the show.",
  ],
  photosTitle: "Photos",
  teamAlt: "Ivan Balkenende with part of the Second Shot Media team at WoTS 2026 in Jaarbeurs Utrecht",
  teamCaption:
    "Ivan with part of the team at the show. Everyone works from the same run sheet, with one point of contact for the organiser.",
  links: [
    { label: "Trade show and conference photographer", path: "/beurs-en-congresfotograaf/" },
    { label: "Videographer in Utrecht", path: "/videograaf-utrecht/" },
    { label: "Event aftermovies", path: "/aftermovie-laten-maken/" },
    { label: "Event photographer and videographer in Utrecht", path: "/evenementen-fotograaf-videograaf-utrecht/" },
  ],
  ctaTitle: "Want your trade show covered?",
};

const text: Record<Locale, typeof nl> = { nl, en };

export function wotsMetadata(locale: Locale) {
  const { seoTitle, seoDescription } = text[locale];
  return buildPageMetadata({
    locale,
    title: seoTitle,
    description: seoDescription,
    path,
    image: "/og/zakelijke-evenementen.jpg",
  });
}

export async function WotsPage({ locale }: { locale: Locale }) {
  const t = text[locale];
  const localPath = localizePath(path, locale);
  const photos = await getGalleryImagesByPath(WOTS_PHOTOS, locale);
  const videos = getVideosByIds(["4VctvA3SmZA", "vxyrHKqrdY4", "aNZTnpKJAdg"], locale);

  return (
    <div className="flex flex-col">
      <PageStructuredData
        breadcrumbs={[
          { name: ui[locale].home, href: localizePath("/", locale) },
          { name: t.tradeShows, href: localizePath("/beurs-en-congresfotograaf/", locale) },
          { name: "WoTS 2026", href: localPath },
        ]}
        extra={[
          {
            "@type": "CreativeWork",
            name: t.seoTitle,
            description: t.seoDescription,
            url: `${SITE_URL}${localPath}`,
            image: `${SITE_URL}/gallery/zakelijk/WoTS-Overzicht---Second-Shot-Media---5.jpg`,
            creator: { "@id": ORG_ID },
            about: {
              "@type": "BusinessEvent",
              name: "WoTS 2026",
              startDate: "2026-09-22",
              endDate: "2026-09-25",
              location: {
                "@type": "Place",
                name: "Jaarbeurs",
                address: { "@type": "PostalAddress", addressLocality: "Utrecht", addressCountry: "NL" },
              },
            },
            inLanguage: LANGUAGE_TAG[locale],
          },
        ]}
      />

      <Hero
        locale={locale}
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        image="/gallery/zakelijk/WoTS-Overzicht---Second-Shot-Media---5.jpg"
        imageAlt={t.heroAlt}
        secondary={{ label: t.tradeShows, href: localizePath("/beurs-en-congresfotograaf/", locale) }}
      />

      <section className="container max-w-screen-2xl py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <dl className="space-y-5 md:col-span-4">
            {t.facts.map((fact) => (
              <div key={fact.label} className="border-t border-border pt-4">
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1 text-lg">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-7 md:col-start-6">
            <h2 className="display text-4xl text-foreground sm:text-5xl">{t.storyTitle}</h2>
            {t.story.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted py-20 md:py-28">
        <div className="container max-w-screen-2xl">
          <h2 className="display mb-12 text-5xl sm:text-6xl">Video</h2>
          <VideoGrid locale={locale} videos={videos} />
          <h2 className="display mb-12 mt-20 text-5xl sm:text-6xl">{t.photosTitle}</h2>
          <Gallery locale={locale} images={photos} layout="grid" className="lg:grid-cols-3" />
        </div>
      </section>

      <section className="container max-w-screen-2xl space-y-20 py-20 md:py-28">
        <figure className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted md:col-span-7">
            <Image
              src={TEAM_PHOTO}
              alt={t.teamAlt}
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="text-lg leading-relaxed text-muted-foreground md:col-span-4 md:col-start-9">
            {t.teamCaption}
          </figcaption>
        </figure>
        <RelatedLinks
          title={ui[locale].relatedTitle}
          links={t.links.map((link) => ({ label: link.label, href: localizePath(link.path, locale) }))}
        />
      </section>

      <CtaBand locale={locale} title={t.ctaTitle} />
    </div>
  );
}
