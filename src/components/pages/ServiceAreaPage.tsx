import Link from "next/link";
import { Hero } from "@/components/layout/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { getCities, getCityPath } from "@/lib/cities";
import { getCityContent } from "@/lib/cities-content";
import { localizeCityName, localizePath, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { ui } from "@/lib/ui";

const nl = {
  seoTitle: "Werkgebied",
  seoDescription:
    "Second Shot Media is gevestigd in Utrecht en legt events vast door heel Nederland: Amsterdam, Rotterdam, Den Haag en verder.",
  heroTitle: "Gevestigd in Utrecht, actief in heel Nederland",
  heroSubtitle:
    "Vanuit het midden van het land zijn wij snel op elke eventlocatie. Voor internationale events maken wij vooraf afspraken over reizen en verblijf.",
  cityFallback: (city: string) => `Eventfotografie en -video in ${city}`,
  notListed: "Staat uw stad er niet bij? Geen probleem, wij werken door heel Nederland.",
};

const en: typeof nl = {
  seoTitle: "Service area",
  seoDescription:
    "Second Shot Media is based in Utrecht and covers events throughout the Netherlands: Amsterdam, Rotterdam, The Hague and beyond.",
  heroTitle: "Based in Utrecht, working throughout the Netherlands",
  heroSubtitle:
    "From the centre of the country we reach any event venue quickly. For international events we agree on travel and accommodation in advance.",
  cityFallback: (city) => `Event photography and video in ${city}`,
  notListed: "Is your city not listed? No problem, we work throughout the Netherlands.",
};

const text: Record<Locale, typeof nl> = { nl, en };

export function serviceAreaMetadata(locale: Locale) {
  const { seoTitle, seoDescription } = text[locale];
  return buildPageMetadata({ locale, title: seoTitle, description: seoDescription, path: "/werkgebied/" });
}

export function ServiceAreaPage({ locale }: { locale: Locale }) {
  const t = text[locale];
  const cities = getCities().map((city) => ({ ...city, name: localizeCityName(city.slug, city.name, locale) }));
  const breadcrumbs = [
    { name: ui[locale].home, href: localizePath("/", locale) },
    { name: t.seoTitle, href: localizePath("/werkgebied/", locale) },
  ];

  return (
    <div className="flex flex-col">
      <PageStructuredData breadcrumbs={breadcrumbs} />

      <Hero
        locale={locale}
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
      />

      <section className="container max-w-screen-2xl py-20 md:py-28">
        <ul className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => {
            const content = getCityContent(city.slug, locale);
            return (
              <li key={city.slug} className="border-b border-border">
                <Link href={localizePath(getCityPath(city.slug), locale)} className="group block py-6 pr-6">
                  <h2 className="heading text-2xl group-hover:underline group-hover:decoration-primary group-hover:underline-offset-8">
                    {city.name}
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    {content?.highlight ?? t.cityFallback(city.name)}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-lg text-muted-foreground">
          {t.notListed}
        </p>
      </section>

      <CtaBand locale={locale} />
    </div>
  );
}
