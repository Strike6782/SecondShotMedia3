import Image from "next/image";
import Link from "next/link";
import { Gallery } from "@/components/gallery/Gallery";
import { VideoGrid } from "@/components/gallery/VideoGrid";
import { Hero } from "@/components/layout/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { EventDay } from "@/components/sections/EventDay";
import { ContentSections } from "@/components/seo/ContentSections";
import { FaqSection } from "@/components/seo/FaqSection";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { getBranches } from "@/lib/branches";
import { getCityContent } from "@/lib/cities-content";
import { getCityPath } from "@/lib/cities";
import { getGalleryImagesByPath } from "@/lib/gallery";
import { localizePath, type Locale } from "@/lib/i18n";
import { getPageContent } from "@/lib/localized-content";
import { getVideosByIds } from "@/lib/portfolio";
import { ui } from "@/lib/ui";

const listVenues = (venues: string[], or: string) =>
  venues.length === 1 ? venues[0] : `${venues.slice(0, -1).join(", ")} ${or} ${venues[venues.length - 1]}`;

const nl = {
  heroTitle: (city: string) => `Eventfotograaf en videograaf in ${city}`,
  venues: (venues: string[]) =>
    `Of uw event nu in ${listVenues(venues, "of")} is, of op een eigen locatie: wij komen naar u toe.`,
  promise: (city: string) =>
    `U krijgt één aanspreekpunt, een eerste selectie dezelfde dag en het volledige album binnen 24 uur. Ook in ${city}.`,
  workTitle: (city: string) => `Ons werk in ${city}`,
  ctaTitle: (city: string) => `Uw event in ${city}?`,
  serviceArea: "Werkgebied",
  allCities: "Alle steden in ons werkgebied",
};

const en: typeof nl = {
  heroTitle: (city) => `Event photographer and videographer in ${city}`,
  venues: (venues) => `Whether your event is at ${listVenues(venues, "or")}, or at a venue of your own: we come to you.`,
  promise: (city) =>
    `You get one point of contact, a first selection the same day and the full album within 24 hours. In ${city} too.`,
  workTitle: (city) => `Our work in ${city}`,
  ctaTitle: (city) => `Your event in ${city}?`,
  serviceArea: "Service area",
  allCities: "All cities in our service area",
};

const text: Record<Locale, typeof nl> = { nl, en };

type CityLandingPageProps = {
  locale: Locale;
  /** Name in the page language, e.g. "The Hague". */
  cityName: string;
  /** Dutch slug, e.g. "den-haag". */
  citySlug: string;
};

// Shared template for city SEO landing pages with local proof content.
export async function CityLandingPage({ locale, cityName, citySlug }: CityLandingPageProps) {
  const t = text[locale];
  const { eventDay, getCityDefinition, getCityFaqs } = getPageContent(locale);
  const localContent = getCityContent(citySlug, locale);
  const faqs = [...(localContent?.faqs ?? []), ...getCityFaqs(cityName)];
  const work = localContent?.work;
  const photos = await getGalleryImagesByPath(work?.photos ?? [], locale);
  const videos = getVideosByIds(work?.videoIds ?? [], locale);
  const path = localizePath(getCityPath(citySlug), locale);

  const breadcrumbs = [
    { name: ui[locale].home, href: localizePath("/", locale) },
    { name: t.serviceArea, href: localizePath("/werkgebied/", locale) },
    { name: cityName, href: path },
  ];

  return (
    <div className="flex flex-col">
      <PageStructuredData breadcrumbs={breadcrumbs} faqs={faqs} />

      <Hero
        locale={locale}
        title={localContent?.heroTitle ?? t.heroTitle(cityName)}
        subtitle={localContent?.heroSubtitle ?? getCityDefinition(cityName)}
      />

      <section className="container max-w-screen-2xl py-20 md:py-28">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
          {localContent?.highlight && <p className="heading text-3xl text-foreground">{localContent.highlight}</p>}
          {localContent?.localProof && <p>{localContent.localProof}</p>}
          {localContent?.venues && localContent.venues.length > 0 && <p>{t.venues(localContent.venues)}</p>}
          <p>{t.promise(cityName)}</p>
        </div>

        {work && (
          <div className="mt-16">
            <h2 className="display text-5xl sm:text-6xl">{t.workTitle(cityName)}</h2>
            <p className="mb-10 mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{work.intro}</p>
            {photos.length > 0 && <Gallery locale={locale} images={photos} layout="grid" className="lg:grid-cols-3" />}
            {videos.length > 0 && (
              <div className={photos.length > 0 ? "mt-12" : undefined}>
                <VideoGrid locale={locale} videos={videos} />
              </div>
            )}
          </div>
        )}

        {localContent?.sections && <ContentSections sections={localContent.sections} className="mt-20" />}

        <div className="mt-20 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {getBranches(locale).map((branch) => (
            <Link key={branch.slug} href={branch.href} prefetch={false} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                <Image
                  src={branch.heroImage}
                  alt={branch.heroImageAlt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-opacity group-hover:opacity-85"
                />
              </div>
              <h2 className="heading mt-4 text-2xl group-hover:underline group-hover:decoration-primary group-hover:underline-offset-8">
                {branch.title}
              </h2>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-muted py-20 md:py-28">
        <div className="container max-w-screen-2xl">
          <h2 className="display mb-14 text-5xl sm:text-6xl">{ui[locale].dayTitle}</h2>
          <EventDay steps={eventDay} />
        </div>
      </section>

      <div className="container max-w-screen-2xl py-20 md:py-28 space-y-20">
        {localContent?.related && <RelatedLinks title={ui[locale].relatedTitle} links={localContent.related} />}
        <FaqSection locale={locale} items={faqs} />
        <p className="text-muted-foreground">
          <Link href={localizePath("/werkgebied/", locale)} className="underline underline-offset-4">
            {t.allCities}
          </Link>
        </p>
      </div>

      <CtaBand locale={locale} title={t.ctaTitle(cityName)} />
    </div>
  );
}
