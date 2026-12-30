import type { NextConfig } from "next";
import path from "path";
import { getCities } from "./src/lib/cities";

// City pages removed in August 2026. Google may still know them, so they lead to the service area page.
const REMOVED_CITIES =
  "alkmaar|alphen-aan-den-rijn|amstelveen|baarn|barendrecht|barneveld|beverwijk|bilthoven|blaricum|breukelen|bunschoten-spakenburg|bussum|capelle-aan-den-ijssel|culemborg|de-bilt|delft|deventer|doesburg|doetinchem|doorn|driebergen-rijsenburg|dronten|druten|elburg|emmeloord|ermelo|gouda|hardenberg|harderwijk|heemskerk|hoofddorp|houten|huizen|ijsselstein|kampen|laren|leiderdorp|lelystad|leusden|lochem|lopik|maarssen|montfoort|naarden|nieuwegein|nijkerk|oss|oudewater|purmerend|putten|rhenen|ridderkerk|rijswijk|s-hertogenbosch|schiedam|soest|spijkenisse|tiel|uden|veenendaal|vianen|waalwijk|wageningen|weesp|wijchen|wijk-bij-duurstede|woerden|zaandam|zaltbommel|zeewolde|zeist|zoetermeer|zutphen";

const nextConfig: NextConfig = {
  // Pin workspace root so builds don't pick up unrelated lockfiles outside this repo.
  turbopack: {
    root: path.join(__dirname),
  },
  // Vercel Hobby image optimization returns 402 once monthly limits are exceeded, so instead
  // we pre-generate WebP variants at build time (scripts/build-image-variants.mjs) and point
  // next/image at them with a custom loader.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1080, 1280, 1920],
    imageSizes: [256, 384],
  },
  trailingSlash: true,
  env: {
    // src/proxy.ts cannot read steden.txt itself, so the build passes the city pages on.
    CITY_SLUGS: getCities()
      .map((city) => city.slug)
      .join("|"),
  },
  experimental: {
    // Dutch and English each have their own root layout, so the 404 page needs its own file.
    globalNotFound: true,
  },
  async headers() {
    // Pages also exist as Markdown (src/proxy.ts), so caches must keep the two apart. The other names are the ones
    // Next.js sets itself.
    return [
      {
        source: "/((?!api/|_next/|_vercel/|.*\\..*).*)",
        headers: [
          {
            key: "Vary",
            value: "Accept, rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch",
          },
        ],
      },
    ];
  },
  async redirects() {
    // Old URLs point to the closest current category.
    return [
      // Bedrijfsfeesten moved to zakelijke events; gala's to festivals.
      { source: "/bedrijfsfeesten-en-galas/", destination: "/zakelijke-evenementen/", permanent: true },
      { source: "/evenementen/", destination: "/festivals/", permanent: true },
      { source: "/leisure/", destination: "/pretparken/", permanent: true },
      { source: "/gala-en-feest/", destination: "/zakelijke-evenementen/", permanent: true },
      { source: "/beurzen/", destination: "/beurs-en-congresfotograaf/", permanent: true },
      { source: "/congressen/", destination: "/beurs-en-congresfotograaf/", permanent: true },
      { source: "/corporate-events/", destination: "/zakelijke-evenementen/", permanent: true },
      { source: "/social-content-leisure/", destination: "/pretparken/", permanent: true },
      { source: "/attractieparken/", destination: "/pretparken/", permanent: true },
      { source: "/videografie/fpv-dronevliegen/", destination: "/fpv-drone/", permanent: true },
      { source: "/festival-fotografie/", destination: "/festivals/", permanent: true },
      { source: "/clubfotografie/", destination: "/festivals/", permanent: true },
      { source: "/evenementen-fotograaf/", destination: "/evenementen-fotograaf-videograaf-utrecht/", permanent: true },
      { source: "/evenementen-videograaf/", destination: "/videograaf-utrecht/", permanent: true },
      { source: "/videografie/", destination: "/aftermovie-laten-maken/", permanent: true },
      { source: "/videografie/evenementen/", destination: "/aftermovie-laten-maken/", permanent: true },
      { source: "/gala-fotografie/", destination: "/festivals/", permanent: true },
      { source: "/contact/", destination: "/over-en-contact/", permanent: true },
      { source: "/studenten/", destination: "/festivals/", permanent: true },
      { source: "/studentenverenigingen/", destination: "/", permanent: true },
      { source: "/beursfotograaf/", destination: "/beurs-en-congresfotograaf/", permanent: true },
      { source: "/congresfotograaf/", destination: "/beurs-en-congresfotograaf/", permanent: true },
      { source: "/portfolio/", destination: "/", permanent: true },
      { source: "/evenementen-fotograaf-utrecht/", destination: "/evenementen-fotograaf-videograaf-utrecht/", permanent: true },
      { source: "/evenementen-fotograaf-amsterdam/", destination: "/evenementen-fotograaf-videograaf-amsterdam/", permanent: true },
      { source: "/evenementen-fotograaf-amersfoort/", destination: "/evenementen-fotograaf-videograaf-amersfoort/", permanent: true },
      { source: `/evenementen-fotograaf-videograaf-:stad(${REMOVED_CITIES})/`, destination: "/werkgebied/", permanent: true },
      // Pages of the first website (plain HTML), still in search indexes.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/evenementen.html", destination: "/evenementen-fotograaf-videograaf-utrecht/", permanent: true },
      { source: "/studenten.html", destination: "/festivals/", permanent: true },
      { source: "/feesten.html", destination: "/zakelijke-evenementen/", permanent: true },
      { source: "/algemenevoorwaarden.html", destination: "/algemene-voorwaarden/", permanent: true },
    ];
  },
};

export default nextConfig;
