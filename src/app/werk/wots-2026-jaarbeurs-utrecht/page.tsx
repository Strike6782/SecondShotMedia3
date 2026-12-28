import Image from "next/image";
import { Gallery } from "@/components/gallery/Gallery";
import { VideoGrid } from "@/components/gallery/VideoGrid";
import { Hero } from "@/components/layout/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { getGalleryImagesByPath } from "@/lib/gallery";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getVideosByIds } from "@/lib/portfolio";
import { ORG_ID } from "@/lib/schema";
import { SITE_URL, TEAM_PHOTO } from "@/lib/site";
import { WOTS_PHOTOS } from "@/lib/work";

const path = "/werk/wots-2026-jaarbeurs-utrecht/";
const title = "Foto en video van vakbeurs WoTS 2026, Jaarbeurs Utrecht";
const description =
  "Zo legden wij vakbeurs WoTS 2026 vast in de Jaarbeurs Utrecht: beursvloer, sprekers en stands in foto, plus een aftermovie en een welkomstvideo.";

export const metadata = buildPageMetadata({ title, description, path, image: "/og/zakelijke-evenementen.jpg" });

const facts = [
  { label: "Event", value: "World of Industry, Technology & Science (WoTS) 2026" },
  { label: "Wanneer", value: "22 tot en met 25 september 2026" },
  { label: "Waar", value: "Jaarbeurs, Utrecht" },
  { label: "Gemaakt", value: "Fotografie, aftermovie, uitgebreide aftermovie en welkomstvideo" },
];

export default async function WotsPage() {
  const photos = await getGalleryImagesByPath(WOTS_PHOTOS);
  const videos = getVideosByIds(["4VctvA3SmZA", "vxyrHKqrdY4", "aNZTnpKJAdg"]);

  return (
    <div className="flex flex-col">
      <PageStructuredData
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Beurs- en congresfotografie", href: "/beurs-en-congresfotograaf/" },
          { name: "WoTS 2026", href: path },
        ]}
        extra={[
          {
            "@type": "CreativeWork",
            name: title,
            description,
            url: `${SITE_URL}${path}`,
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
            inLanguage: "nl-NL",
          },
        ]}
      />

      <Hero
        title="Vakbeurs WoTS 2026 in de Jaarbeurs Utrecht"
        subtitle="Vier beursdagen, meerdere hallen en één team. In foto en video."
        image="/gallery/zakelijk/WoTS-Overzicht---Second-Shot-Media---5.jpg"
        imageAlt="Overzicht van vakbeurs WoTS 2026 in de Jaarbeurs Utrecht"
        secondary={{ label: "Beurs- en congresfotografie", href: "/beurs-en-congresfotograaf/" }}
      />

      <section className="container max-w-screen-2xl py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <dl className="space-y-5 md:col-span-4">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-border pt-4">
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1 text-lg">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-7 md:col-start-6">
            <h2 className="display text-4xl text-foreground sm:text-5xl">Meerdere werelden, één beeldtaal</h2>
            <p>
              WoTS bestaat uit drie werelden onder één dak: World of Industry, World of Electronics en World of
              Laboratory. Elke wereld heeft eigen exposanten en een eigen publiek. Dat verschil wilden wij laten zien,
              terwijl de beelden samen toch als één beurs aanvoelen.
            </p>
            <p>
              Daarom fotografeerden wij per wereld: de drukte op de vloer, gesprekken bij stands, demonstraties en
              sprekers met hun publiek. De foto&apos;s zijn ook per wereld geordend, zodat elke wereld zijn eigen beelden heeft.
            </p>
            <p>
              Voor video maakten wij drie producties met elk een eigen doel: een welkomstvideo voor bezoekers, een
              korte aftermovie voor een snelle indruk en een uitgebreide aftermovie voor wie de sfeer en inhoud van de
              beurs wil terugzien.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted py-20 md:py-28">
        <div className="container max-w-screen-2xl">
          <h2 className="display mb-12 text-5xl sm:text-6xl">Video</h2>
          <VideoGrid videos={videos} />
          <h2 className="display mb-12 mt-20 text-5xl sm:text-6xl">Foto&apos;s</h2>
          <Gallery images={photos} layout="grid" className="lg:grid-cols-3" />
        </div>
      </section>

      <section className="container max-w-screen-2xl space-y-20 py-20 md:py-28">
        <figure className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted md:col-span-7">
            <Image
              src={TEAM_PHOTO}
              alt="Ivan Balkenende met een deel van het team van Second Shot Media op WoTS 2026 in de Jaarbeurs Utrecht"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="text-lg leading-relaxed text-muted-foreground md:col-span-4 md:col-start-9">
            Ivan met een deel van het team op de beurs. Iedereen werkt volgens hetzelfde draaiboek, met één
            aanspreekpunt voor de organisatie.
          </figcaption>
        </figure>
        <RelatedLinks
          links={[
            { label: "Beursfotograaf en congresfotograaf", href: "/beurs-en-congresfotograaf/" },
            { label: "Videograaf in Utrecht", href: "/videograaf-utrecht/" },
            { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
            { label: "Eventfotograaf en videograaf in Utrecht", href: "/evenementen-fotograaf-videograaf-utrecht/" },
          ]}
        />
      </section>

      <CtaBand title="Uw beurs in beeld?" />
    </div>
  );
}
