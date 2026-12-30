import fs from "fs";
import path from "path";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { TEAM_PHOTO } from "@/lib/site";

// socialStats: reach of the short-form social media videos made in 2026.
const nl = {
  title: "Eén gezicht, een heel team erachter.",
  paragraphs: [
    "Ivan Balkenende is de oprichter van Second Shot Media. In 7 jaar legde hij meer dan 220 events vast, van stadsfeesten tot internationale events met 50.000 bezoekers.",
    "Bij elke opdracht is hij uw aanspreekpunt: hij maakt het voorstel, brieft het team en staat vaak zelf achter de camera. Voor grotere events werkt hij met een vaste poule fotografen, videografen en editors uit heel Nederland. Iedereen werkt volgens dezelfde briefing en stijl.",
  ],
  tagline: "Elk bijzonder moment verdient een tweede kans om te schitteren.",
  ivanAlt: "Ivan Balkenende met camera op een event van Second Shot Media",
  teamAlt: "Het team van Second Shot Media met camera's op de vakbeurs WoTS in de Jaarbeurs Utrecht",
  teamCaption: "Ivan met een deel van het team op de WoTS in de Jaarbeurs Utrecht",
  stats: [
    { value: "7", label: "jaar actief" },
    { value: "220+", label: "events" },
    { value: "1.640+", label: "opgeleverde foto's" },
    { value: "415+", label: "opgeleverde video's" },
  ],
  socialTitle: "Bereik social media video's (2026)",
  socialStats: [
    { value: "1,13 mln", label: "weergaven per maand gemiddeld" },
    { value: "19", label: "video's met meer dan 100.000 views" },
    { value: "911K", label: "views op best presterende video" },
  ],
};

const en: typeof nl = {
  title: "One face, a whole team behind it.",
  paragraphs: [
    "Ivan Balkenende is the founder of Second Shot Media. In 7 years he has covered more than 220 events, from city festivals to international events with 50,000 visitors.",
    "He is your point of contact on every job: he writes the proposal, briefs the team and is often behind the camera himself. For larger events he works with a regular pool of photographers, videographers and editors from all over the Netherlands. Everyone works to the same briefing and in the same style.",
  ],
  tagline: "Every special moment deserves a second chance to shine.",
  ivanAlt: "Ivan Balkenende with his camera at an event covered by Second Shot Media",
  teamAlt: "The Second Shot Media team with cameras at the WoTS trade show in Jaarbeurs Utrecht",
  teamCaption: "Ivan with part of the team at WoTS in Jaarbeurs Utrecht",
  stats: [
    { value: "7", label: "years in business" },
    { value: "220+", label: "events" },
    { value: "1,640+", label: "photos delivered" },
    { value: "415+", label: "videos delivered" },
  ],
  socialTitle: "Social media video reach (2026)",
  socialStats: [
    { value: "1.13M", label: "average views per month" },
    { value: "19", label: "videos with more than 100,000 views" },
    { value: "911K", label: "views on the best-performing video" },
  ],
};

const text: Record<Locale, typeof nl> = { nl, en };

const hasTeamPhoto = fs.existsSync(path.join(process.cwd(), "public", TEAM_PHOTO));
// Until the group photo exists, show its frame only in development and Vercel previews.
const showTeamPlaceholder =
  !hasTeamPhoto && (process.env.NODE_ENV !== "production" || process.env.VERCEL_ENV === "preview");

// Ivan as the face of the company, with the team behind him.
// Desktop: two equal photos on the left, stretched to the height of the text column.
// Mobile: text, Ivan's photo, stats, group photo. The column wrappers use `contents`
// below lg so their children can be reordered individually.
export function TeamSection({ locale }: { locale: Locale }) {
  const t = text[locale];

  return (
    <section className="container max-w-screen-2xl py-20 md:py-28">
      <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:gap-16">
        <div className="contents lg:col-span-5 lg:flex lg:flex-col lg:gap-6">
          <div className="relative order-2 aspect-[3/2] overflow-hidden bg-muted lg:order-none lg:aspect-auto lg:min-h-64 lg:flex-1">
            <Image
              src="/images/ivan-portret.jpg"
              alt={t.ivanAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[52%_center]"
            />
          </div>
          {hasTeamPhoto && (
            <figure className="relative order-4 aspect-[3/2] overflow-hidden bg-muted lg:order-none lg:aspect-auto lg:min-h-64 lg:flex-1">
              <Image
                src={TEAM_PHOTO}
                alt={t.teamAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-0 left-0 bg-ink/85 px-3 py-1.5 text-sm font-semibold text-ink-foreground">
                {t.teamCaption}
              </figcaption>
            </figure>
          )}
          {showTeamPlaceholder && (
            <div className="order-4 flex aspect-[3/2] items-center justify-center border-2 border-dashed border-border bg-muted p-6 text-center lg:order-none lg:aspect-auto lg:min-h-64 lg:flex-1">
              <p className="max-w-xs text-sm text-muted-foreground">
                Plek voor de teamfoto. Zet een liggende groepsfoto in <code>public{TEAM_PHOTO}</code> en hij verschijnt
                hier. Deze melding is alleen zichtbaar in previews.
              </p>
            </div>
          )}
        </div>

        <div className="contents lg:col-span-7 lg:flex lg:flex-col lg:gap-8">
          <div className="order-1 flex flex-col gap-8 lg:order-none">
            <h2 className="display text-5xl sm:text-6xl">{t.title}</h2>
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
              {t.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <blockquote className="max-w-2xl border-l-2 border-primary pl-6">
              <p className="heading text-2xl sm:text-3xl">&ldquo;{t.tagline}&rdquo;</p>
            </blockquote>
          </div>

          <div className="order-3 flex flex-col gap-8 lg:order-none">
            <dl className="grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
              {t.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="heading text-4xl">{stat.value}</dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-border pt-8">
              <p className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {t.socialTitle}
              </p>
              <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                {t.socialStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="heading text-4xl">{stat.value}</dd>
                    <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
