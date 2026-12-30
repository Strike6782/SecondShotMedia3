import { Gallery } from "@/components/gallery/Gallery";
import { VideoGrid } from "@/components/gallery/VideoGrid";
import { Hero } from "@/components/layout/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { EventDay } from "@/components/sections/EventDay";
import { ClientLogoGrid } from "@/components/seo/ClientLogoGrid";
import { FaqSection } from "@/components/seo/FaqSection";
import { ContentSections } from "@/components/seo/ContentSections";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { TestimonialsSection } from "@/components/seo/TestimonialsSection";
import type { BranchConfig } from "@/lib/branches";
import { getGalleryImagesByPath, getGalleryImagesForBranch } from "@/lib/gallery";
import { LANGUAGE_TAG, localizePath, type Locale } from "@/lib/i18n";
import { getPageContent } from "@/lib/localized-content";
import { getVideosByIds, getYoutubeVideosForBranch } from "@/lib/portfolio";
import { getLeisureReels } from "@/lib/reels";
import type { ServicePageConfig } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { ui } from "@/lib/ui";

const nl = {
  deliverables: "Wat u ontvangt",
  clients: "Opdrachtgevers",
  recentWork: "Recent werk",
};

const en: typeof nl = {
  deliverables: "What you receive",
  clients: "Clients",
  recentWork: "Recent work",
};

const text: Record<Locale, typeof nl> = { nl, en };

type BranchPageProps = {
  locale: Locale;
  /** Already in the right language, see getBranches() and getServicePages(). */
  branch: BranchConfig | ServicePageConfig;
};

// Event type page: what you get, recent work, how the day runs, questions.
export async function BranchPage({ locale, branch }: BranchPageProps) {
  const t = text[locale];
  // Service pages pick their own photos and videos; event types show everything tagged with their slug.
  const galleryImages =
    "photos" in branch ? await getGalleryImagesByPath(branch.photos, locale) : await getGalleryImagesForBranch(branch.slug, locale);
  // Show every photo; pick the column count that leaves no half-empty last row where possible.
  const columns = galleryImages.length % 3 === 0 ? 3 : galleryImages.length % 2 === 0 ? 2 : 3;
  const videos = "videoIds" in branch ? getVideosByIds(branch.videoIds, locale) : getYoutubeVideosForBranch(branch.slug, locale);
  const reels = branch.showReels ? await getLeisureReels(locale) : [];
  const timeline = branch.process ?? { title: ui[locale].dayTitle, steps: getPageContent(locale).eventDay };
  const breadcrumbs = [
    { name: ui[locale].home, href: localizePath("/", locale) },
    { name: branch.title, href: branch.href },
  ];

  return (
    <div className="flex flex-col">
      <PageStructuredData
        breadcrumbs={breadcrumbs}
        faqs={branch.faqs}
        extra={[
          {
            "@type": "WebPage",
            "@id": `${SITE_URL}${branch.href}#webpage`,
            url: `${SITE_URL}${branch.href}`,
            name: branch.seoTitle,
            description: branch.seoDescription,
            inLanguage: LANGUAGE_TAG[locale],
            about: { "@id": `${SITE_URL}${branch.href}#service` },
            primaryImageOfPage: `${SITE_URL}${branch.heroImage}`,
          },
        ]}
      />

      <Hero
        locale={locale}
        title={branch.heroTitle}
        subtitle={branch.heroSubtitle}
        image={branch.heroImage}
        imageAlt={branch.heroImageAlt}
        portrait={branch.heroPortrait}
        secondary={{ label: ui[locale].howWeWork, href: localizePath("/werkwijze/", locale) }}
      />

      <section className="container max-w-screen-2xl py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 className="display text-4xl sm:text-5xl md:col-span-5">{branch.introTitle}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-6 md:col-start-7">
            {branch.introParagraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-12">
          <h2 className="heading text-3xl md:col-span-5">{t.deliverables}</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2 md:col-span-7">
            {branch.deliverables.map((item) => (
              <li key={item} className="border-t border-border py-4 text-lg">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {branch.sections && <ContentSections sections={branch.sections} className="mt-20" />}

        {branch.logos && branch.logos.length > 0 && (
          <div className="mt-20 space-y-6">
            <h2 className="heading text-3xl">{t.clients}</h2>
            <ClientLogoGrid logos={branch.logos} />
          </div>
        )}

        {branch.testimonials && branch.testimonials.length > 0 && (
          <div className="mt-20">
            <TestimonialsSection locale={locale} items={branch.testimonials} />
          </div>
        )}
      </section>

      {(galleryImages.length > 0 || reels.length > 0 || videos.length > 0) && (
        <section className="bg-muted py-20 md:py-28" aria-labelledby="werk-heading">
          <div className="container max-w-screen-2xl">
            <h2 id="werk-heading" className="display mb-12 text-5xl sm:text-6xl">
              {t.recentWork}
            </h2>
            {galleryImages.length > 0 && (
              <Gallery
                locale={locale}
                images={galleryImages}
                layout="grid"
                className={columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}
              />
            )}
            {reels.length > 0 && (
              <div className={galleryImages.length > 0 ? "mt-20" : undefined}>
                <h3 className="heading mb-8 text-3xl">Reels</h3>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {reels.map((reel) => (
                    <figure key={reel.videoSrc} className="space-y-2">
                      <div className="aspect-[9/16] overflow-hidden bg-ink">
                        <video
                          controls
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover"
                          src={`${reel.videoSrc}#t=0.1`}
                        />
                      </div>
                      <figcaption className="text-sm font-semibold">{reel.title}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
            {videos.length > 0 && (
              <div className={galleryImages.length > 0 || reels.length > 0 ? "mt-20" : undefined}>
                <h3 className="heading mb-8 text-3xl">Video</h3>
                <VideoGrid locale={locale} videos={videos} />
              </div>
            )}
          </div>
        </section>
      )}

      <section className="container max-w-screen-2xl py-20 md:py-28" aria-labelledby="dag-heading">
        <h2 id="dag-heading" className="display mb-14 max-w-3xl text-5xl sm:text-6xl">
          {timeline.title}
        </h2>
        <EventDay steps={timeline.steps} />
      </section>

      <div className="container max-w-screen-2xl space-y-20 pb-20 md:pb-28">
        {branch.related && <RelatedLinks title={ui[locale].relatedTitle} links={branch.related} />}
        <FaqSection locale={locale} items={branch.faqs} />
      </div>

      <CtaBand locale={locale} />
    </div>
  );
}
