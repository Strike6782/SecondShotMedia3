import { Hero } from "@/components/layout/Hero";
import { FaqSection } from "@/components/seo/FaqSection";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { localizePath, type Locale } from "@/lib/i18n";
import { getPageContent } from "@/lib/localized-content";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { ui } from "@/lib/ui";

const nl = {
  seoTitle: "Werken bij",
  seoDescription:
    "Second Shot Media werkt per opdracht met een vaste poule freelance fotografen, videografen en editors. Op dit moment zijn er geen openstaande vacatures.",
  heroTitle: "Werken bij Second Shot Media",
  heroSubtitle: "Op dit moment zijn er geen openstaande vacatures.",
  title: "Ons team is compleet",
  paragraphs: [
    "Second Shot Media werkt per opdracht met een vaste poule freelance fotografen, videografen en editors. Op dit moment is dat team compleet en zoeken wij geen nieuwe mensen.",
    "Komt er een plek vrij, dan plaatsen wij de vacature op deze pagina.",
  ],
};

const en: typeof nl = {
  seoTitle: "Work with us",
  seoDescription:
    "Second Shot Media works per project with a regular pool of freelance photographers, videographers and editors. There are no openings at the moment.",
  heroTitle: "Work with Second Shot Media",
  heroSubtitle: "There are no openings at the moment.",
  title: "Our team is complete",
  paragraphs: [
    "Second Shot Media works per project with a regular pool of freelance photographers, videographers and editors. At the moment that team is complete and we are not looking for new people.",
    "If a place becomes available, we will post it on this page.",
  ],
};

const text: Record<Locale, typeof nl> = { nl, en };

export function careersMetadata(locale: Locale) {
  const { seoTitle, seoDescription } = text[locale];
  return buildPageMetadata({ locale, title: seoTitle, description: seoDescription, path: "/werken-bij/" });
}

export function CareersPage({ locale }: { locale: Locale }) {
  const t = text[locale];
  const { werkenBijContent } = getPageContent(locale);
  const breadcrumbs = [
    { name: ui[locale].home, href: localizePath("/", locale) },
    { name: t.seoTitle, href: localizePath("/werken-bij/", locale) },
  ];

  return (
    <div className="flex flex-col">
      <PageStructuredData breadcrumbs={breadcrumbs} faqs={werkenBijContent.faqs} />

      <Hero
        locale={locale}
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        showCta={false}
      />

      <section className="container max-w-screen-2xl py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 className="display text-5xl sm:text-6xl md:col-span-5">{t.title}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-6 md:col-start-7">
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <div className="container max-w-screen-2xl pb-20 md:pb-28">
        <FaqSection locale={locale} items={werkenBijContent.faqs} />
      </div>
    </div>
  );
}
