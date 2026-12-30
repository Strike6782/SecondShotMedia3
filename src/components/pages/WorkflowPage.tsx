import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/layout/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { EventDay } from "@/components/sections/EventDay";
import { FaqSection } from "@/components/seo/FaqSection";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { localizePath, type Locale } from "@/lib/i18n";
import { getPageContent } from "@/lib/localized-content";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import type { FaqItem } from "@/lib/types";
import { ui } from "@/lib/ui";

const nl = {
  seoTitle: "Werkwijze",
  seoDescription:
    "Van aanvraag tot levering met één aanspreekpunt: briefing, eerste selectie dezelfde dag en het volledige album binnen 24 uur. Met FPV-drone als optie.",
  heroTitle: "Van aanvraag tot album, met één aanspreekpunt",
  heroSubtitle:
    "U regelt een event. Wij zorgen dat de beelden op tijd, in één stijl en zonder gedoe bij u terechtkomen.",
  heroAlt: "Lege congreszaal vlak voor de start van het programma",
  stepsTitle: "Stap voor stap",
  addOnsTitle: "Uitbreidingen",
  droneAlt: "Ivan met FPV-bril en drone",
  droneLink: "Meer over FPV-drone",
  faqs: [
    {
      question: "Hoe komt de prijs tot stand?",
      answer:
        "Dat verschilt per evenement. Neem contact op met Ivan voor een offerte op maat. Wij kijken graag met u mee wat u nodig heeft.",
    },
    {
      question: "Wat als het programma op de dag verandert?",
      answer:
        "Dat gebeurt bijna altijd. Omdat het team de briefing kent en Ivan op de dag zelf uw aanspreekpunt is, schuiven wij mee zonder dat er momenten verloren gaan.",
    },
    {
      question: "Mag ik de beelden overal gebruiken?",
      answer:
        "In het voorstel leggen wij vast waar u de beelden voor mag gebruiken, zodat daar achteraf geen vragen over zijn.",
    },
    {
      question: "Hoeveel revisierondes zitten er in een video?",
      answer: "Eén revisieronde is inbegrepen. Extra rondes zijn mogelijk tegen het editingtarief.",
    },
  ] satisfies FaqItem[],
};

const en: typeof nl = {
  seoTitle: "How we work",
  seoDescription:
    "From enquiry to delivery with one point of contact: briefing, first selection the same day and the full album within 24 hours. With FPV drone as an option.",
  heroTitle: "From enquiry to album, with one point of contact",
  heroSubtitle:
    "You organise the event. We make sure the images reach you on time, in one style and without hassle.",
  heroAlt: "Empty conference room just before the start of the programme",
  stepsTitle: "Step by step",
  addOnsTitle: "Extras",
  droneAlt: "Ivan with FPV goggles and drone",
  droneLink: "More about FPV drone",
  faqs: [
    {
      question: "How is the price determined?",
      answer:
        "That differs per event. Contact Ivan for a tailor-made quote. We are happy to help you work out what you need.",
    },
    {
      question: "What if the programme changes on the day?",
      answer:
        "That nearly always happens. Because the team knows the briefing and Ivan is your point of contact on the day itself, we adapt without missing moments.",
    },
    {
      question: "Can I use the images everywhere?",
      answer:
        "The proposal states what you may use the images for, so there are no questions about it afterwards.",
    },
    {
      question: "How many rounds of revisions does a video include?",
      answer: "One round of revisions is included. Extra rounds are possible at the editing rate.",
    },
  ],
};

const text: Record<Locale, typeof nl> = { nl, en };

export function workflowMetadata(locale: Locale) {
  const { seoTitle, seoDescription } = text[locale];
  return buildPageMetadata({
    locale,
    title: seoTitle,
    description: seoDescription,
    path: "/werkwijze/",
    image: "/og/werkwijze.jpg",
  });
}

export function WorkflowPage({ locale }: { locale: Locale }) {
  const t = text[locale];
  const { addOns, workflow } = getPageContent(locale);
  const breadcrumbs = [
    { name: ui[locale].home, href: localizePath("/", locale) },
    { name: t.seoTitle, href: localizePath("/werkwijze/", locale) },
  ];
  const [drone, ...otherAddOns] = addOns;

  return (
    <div className="flex flex-col">
      <PageStructuredData breadcrumbs={breadcrumbs} faqs={t.faqs} />

      <Hero
        locale={locale}
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        image="/gallery/zakelijk/Nico-Campus-2026---Second-Shot-Media-97.jpg"
        imageAlt={t.heroAlt}
      />

      <section className="container max-w-screen-2xl py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="display text-5xl sm:text-6xl md:sticky md:top-28">{t.stepsTitle}</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <EventDay steps={workflow} layout="column" />
          </div>
        </div>
      </section>

      <section id="uitbreidingen" className="scroll-mt-16 bg-muted py-20 md:py-28">
        <div className="container max-w-screen-2xl">
          <h2 className="display mb-14 max-w-3xl text-5xl sm:text-6xl">{t.addOnsTitle}</h2>

          <div id={drone.id} className="grid scroll-mt-24 gap-10 md:grid-cols-12 md:items-center">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink md:col-span-5">
              <Image
                src="/images/fpv-drone.jpg"
                alt={t.droneAlt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-4 md:col-span-6 md:col-start-7">
              <h3 className="display text-4xl sm:text-5xl">{drone.title}</h3>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{drone.text}</p>
              <Link href={localizePath("/fpv-drone/", locale)} className="inline-block font-semibold underline underline-offset-4">
                {t.droneLink}
              </Link>
            </div>
          </div>

          <ul className="mt-20 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {otherAddOns.map((item) => (
              <li key={item.id} id={item.id} className="border-t border-foreground/20 py-6">
                <h3 className="heading text-2xl">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container max-w-screen-2xl py-20 md:py-28">
        <FaqSection locale={locale} items={t.faqs} />
      </div>

      <CtaBand locale={locale} showWorkflowLink={false} />
    </div>
  );
}
