import { CityLandingPage } from "@/components/seo/CityLandingPage";
import { getCityContent } from "@/lib/cities-content";
import { getCities, getCityPath, getCityRoutePrefix } from "@/lib/cities";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const prefix = `${getCityRoutePrefix()}-`;

// Only the cities from steden.txt exist; anything else is a plain 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return getCities().map((city) => ({
    slug: `${getCityRoutePrefix()}-${city.slug}`,
  }));
}

function parseCitySlug(fullSlug: string): string | null {
  if (!fullSlug.startsWith(prefix)) return null;
  return fullSlug.slice(prefix.length);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const citySlug = parseCitySlug(slug);
  const cities = getCities();
  const city = cities.find((c) => c.slug === citySlug);
  const cityName = city?.name ?? citySlug ?? slug;
  const content = citySlug ? getCityContent(citySlug, "nl") : undefined;

  return buildPageMetadata({
    locale: "nl",
    title: content?.seoTitle ?? `Eventfotograaf en videograaf in ${cityName}`,
    description:
      content?.seoDescription ??
      `Eventfotograaf en videograaf in ${cityName} voor beurzen, congressen, bedrijfsfeesten en festivals. Eerste foto's dezelfde dag, album binnen 24 uur.`,
    path: getCityPath(citySlug ?? slug),
  });
}

export default async function CityPage({ params }: PageProps) {
  const { slug } = await params;
  const citySlug = parseCitySlug(slug);
  if (!citySlug) notFound();

  const city = getCities().find((c) => c.slug === citySlug);
  if (!city) notFound();

  return <CityLandingPage locale="nl" cityName={city.name} citySlug={city.slug} />;
}
