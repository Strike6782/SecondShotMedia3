import Image from "next/image";
import Link from "next/link";
import { VideoGrid } from "@/components/gallery/VideoGrid";
import { Hero } from "@/components/layout/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { EventDay } from "@/components/sections/EventDay";
import { HomePortfolio, type PortfolioPhoto } from "@/components/sections/HomePortfolio";
import { TeamSection } from "@/components/sections/TeamSection";
import { ContentSections } from "@/components/seo/ContentSections";
import { FaqSection } from "@/components/seo/FaqSection";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { getBranches } from "@/lib/branches";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getGalleryImagesForBranch } from "@/lib/gallery";
import { localizePath, type Locale } from "@/lib/i18n";
import { getPageContent } from "@/lib/localized-content";
import { getFeaturedYoutubeVideos } from "@/lib/portfolio";
import { ui } from "@/lib/ui";

const nl = {
  seoTitle: "Eventfotograaf en videograaf uit Utrecht | Second Shot Media",
  seoDescription:
    "Foto en video voor zakelijke events, bedrijfsfeesten, festivals en leisure. Eerste selectie dezelfde dag, album binnen 24 uur. Utrecht en heel Nederland.",
  heroTitle: "Foto en video van uw event.\nNog dezelfde dag opgeleverd.",
  heroSubtitle:
    "Second Shot Media is eventfotograaf en videograaf voor zakelijke events, bedrijfsfeesten, festivals, pretparken en andere leisure. Gevestigd in Utrecht, actief in heel Nederland.",
  heroAlt: "Spreker op het podium van een beurs voor een vol publiek",
  heroSecondary: "Bekijk ons werk",
  eventsTitle: "Waar wij voor werken",
  dayTitle: "Uw eventdag, en wanneer u wat ontvangt",
  dayText:
    "Na afloop wilt u zo snel mogelijk laten zien hoe uw event was: aan deelnemers, partners en iedereen die er niet bij was. Daarom ontvangt u de sterkste beelden nog dezelfde dag, en het volledige album binnen 24 uur.",
  portfolioTitle: "Uit ons portfolio",
  portfolioText: "Een greep uit ons werk. Klik op een foto voor meer van die categorie.",
  videoText: "Aftermovies, recaps en highlights, liggend en verticaal. Desgewenst met FPV-dronebeelden.",
  videoLink: "Meer over een aftermovie laten maken",
};

const en: typeof nl = {
  seoTitle: "Event photographer and videographer in the Netherlands",
  seoDescription:
    "Event photography and video for corporate events, festivals and leisure. First selection the same day, album within 24 hours. Based in Utrecht, Netherlands.",
  heroTitle: "Photo and video of your event.\nDelivered the same day.",
  heroSubtitle:
    "Second Shot Media is an event photographer and videographer for corporate events, company parties, festivals, theme parks and other leisure. Based in Utrecht, working throughout the Netherlands.",
  heroAlt: "Speaker on stage at a trade show in front of a full audience",
  heroSecondary: "See our work",
  eventsTitle: "What we work for",
  dayTitle: "Your event day, and when you receive what",
  dayText:
    "Afterwards you want to show as soon as possible what your event was like: to participants, partners and everyone who could not be there. That is why you receive the strongest images the same day, and the full album within 24 hours.",
  portfolioTitle: "From our portfolio",
  portfolioText: "A selection of our work. Click a photo to see more from that category.",
  videoText: "Aftermovies, recaps and highlights, landscape and vertical. With FPV drone footage if you like.",
  videoLink: "More about event aftermovies",
};

const text: Record<Locale, typeof nl> = { nl, en };

export function homeMetadata(locale: Locale) {
  const { seoTitle, seoDescription } = text[locale];
  return buildPageMetadata({ locale, title: seoTitle, description: seoDescription, path: "/", absoluteTitle: true });
}

export async function HomePage({ locale }: { locale: Locale }) {
  const t = text[locale];
  const branches = getBranches(locale);
  const { eventDay, homeContent, homeWork } = getPageContent(locale);
  const portfolioGroups: PortfolioPhoto[][] = await Promise.all(
    branches.map(async (branch) =>
      (await getGalleryImagesForBranch(branch.slug, locale)).map((img) => ({
        ...img,
        category: branch.title,
        href: branch.href,
      }))
    )
  );

  const featuredVideos = getFeaturedYoutubeVideos(locale);
  const breadcrumbs = [{ name: ui[locale].home, href: localizePath("/", locale) }];

  return (
    <div className="flex flex-col">
      <PageStructuredData breadcrumbs={breadcrumbs} faqs={homeContent.faqs} />

      <Hero
        locale={locale}
        size="home"
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        image="/gallery/zakelijk/Cybersec---Second-Shot-Media-7.jpg"
        imageAlt={t.heroAlt}
        secondary={{ label: t.heroSecondary, href: "#events" }}
      />

      {/* Ivan as the face of the company, with the team behind him */}
      <TeamSection locale={locale} />

      {/* Event types */}
      <section id="events" className="scroll-mt-16 bg-muted py-20 md:py-28" aria-labelledby="events-heading">
        <div className="container max-w-screen-2xl">
          <h2 id="events-heading" className="display mb-14 max-w-3xl text-5xl sm:text-6xl">
            {t.eventsTitle}
          </h2>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {branches.map((branch) => (
              <Link key={branch.slug} href={branch.href} prefetch={false} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden bg-ink">
                  <Image
                    src={branch.heroImage}
                    alt={branch.heroImageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-opacity duration-300 group-hover:opacity-85"
                  />
                </div>
                <h3 className="heading mt-5 text-3xl sm:text-4xl group-hover:underline group-hover:decoration-primary group-hover:decoration-2 group-hover:underline-offset-8">
                  {branch.title}
                </h3>
                <p className="mt-2 max-w-lg text-lg text-muted-foreground">{branch.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The event day: the promise, shown as a timeline */}
      <section className="container max-w-screen-2xl py-20 md:py-28" aria-labelledby="dag-heading">
        <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="dag-heading" className="display text-5xl sm:text-6xl md:col-span-6">
            {t.dayTitle}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8">
            {t.dayText}
          </p>
        </div>
        <EventDay steps={eventDay} />
      </section>

      <section className="container max-w-screen-2xl pb-20 md:pb-28" aria-labelledby="portfolio-heading">
        <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="portfolio-heading" className="display text-5xl sm:text-6xl md:col-span-6">
            {t.portfolioTitle}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8">
            {t.portfolioText}
          </p>
        </div>
        <HomePortfolio groups={portfolioGroups} />
      </section>

      {featuredVideos.length > 0 && (
        <section className="bg-muted py-20 md:py-28" aria-labelledby="video-heading">
          <div className="container max-w-screen-2xl">
            <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
              <h2 id="video-heading" className="display text-5xl sm:text-6xl md:col-span-6">
                Video
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8">
                {t.videoText}{" "}
                <Link href={localizePath("/aftermovie-laten-maken/", locale)} className="text-foreground underline underline-offset-4">
                  {t.videoLink}
                </Link>
              </p>
            </div>
            <VideoGrid locale={locale} videos={featuredVideos} />
          </div>
        </section>
      )}

      <div className="container max-w-screen-2xl space-y-20 py-20 md:py-28">
        <ContentSections sections={homeWork} />
        <FaqSection locale={locale} items={homeContent.faqs} />
      </div>

      <CtaBand locale={locale} />
    </div>
  );
}
