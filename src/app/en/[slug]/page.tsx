import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BranchPage } from "@/components/pages/BranchPage";
import { CityLandingPage } from "@/components/seo/CityLandingPage";
import { getBranches } from "@/lib/branches";
import { getCities, getCityPath } from "@/lib/cities";
import { getCityContent } from "@/lib/cities-content";
import { localizeCityName, localizePath } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getServicePages } from "@/lib/services";

// English version of every service page and city page. The addresses come from src/lib/i18n.ts.
type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

const services = [
  ...getBranches("nl").map((branch) => ({ dutch: branch, image: `/og/${branch.slug}.jpg` })),
  ...getServicePages("nl").map((service) => ({ dutch: service, image: service.ogImage })),
].map(({ dutch, image }) => ({
  path: dutch.href,
  image,
  page: [...getBranches("en"), ...getServicePages("en")].find((page) => page.slug === dutch.slug)!,
}));

const cities = getCities().map((city) => ({
  path: getCityPath(city.slug),
  citySlug: city.slug,
  cityName: localizeCityName(city.slug, city.name, "en"),
}));

const toSlug = (dutchPath: string) => localizePath(dutchPath, "en").split("/")[2];

export function generateStaticParams() {
  return [...services, ...cities].map(({ path }) => ({ slug: toSlug(path) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const service = services.find(({ path }) => toSlug(path) === slug);
  if (service) {
    return buildPageMetadata({
      locale: "en",
      title: service.page.seoTitle,
      description: service.page.seoDescription,
      path: service.path,
      image: service.image,
    });
  }

  const city = cities.find(({ path }) => toSlug(path) === slug);
  if (!city) notFound();
  const content = getCityContent(city.citySlug, "en");
  return buildPageMetadata({
    locale: "en",
    title: content?.seoTitle ?? `Event photographer and videographer in ${city.cityName}`,
    description:
      content?.seoDescription ??
      `Event photographer and videographer in ${city.cityName} for conferences, trade shows, parties and festivals. First photos the same day, album within 24 hours.`,
    path: city.path,
  });
}

export default async function EnglishServiceOrCityPage({ params }: PageProps) {
  const { slug } = await params;

  const service = services.find(({ path }) => toSlug(path) === slug);
  if (service) return <BranchPage locale="en" branch={service.page} />;

  const city = cities.find(({ path }) => toSlug(path) === slug);
  if (!city) notFound();
  return <CityLandingPage locale="en" cityName={city.cityName} citySlug={city.citySlug} />;
}
