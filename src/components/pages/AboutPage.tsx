import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { Hero } from "@/components/layout/Hero";
import { TeamSection } from "@/components/sections/TeamSection";
import { FaqSection } from "@/components/seo/FaqSection";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { localizePath, type Locale } from "@/lib/i18n";
import { getPageContent } from "@/lib/localized-content";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { CONTACT_EMAIL, CONTACT_GOOGLE, CONTACT_INSTAGRAM, CONTACT_LINKEDIN, KVK, OFFERTE_MAILTO } from "@/lib/site";
import { ui } from "@/lib/ui";

const nl = {
  seoTitle: "Over ons en contact",
  seoDescription:
    "Maak kennis met Ivan Balkenende en het team van Second Shot Media. Gevestigd in Utrecht, actief door heel Nederland. Vraag een voorstel aan voor uw event.",
  heroTitle: "Ivan Balkenende en team",
  whyTitle: "Waarom Second Shot",
  whyText:
    "Op een event gebeurt alles één keer. De speech, de prijsuitreiking, de volle zaal: er is geen tweede take. Wij zorgen dat die momenten toch een tweede leven krijgen, in uw verslag, op LinkedIn en in de aankondiging van de volgende editie.",
  contactTitle: "Contact",
  contactText:
    "Stuur datum, locatie, tijden en waar u de beelden voor wilt gebruiken. Ivan neemt persoonlijk contact met u op.",
  preferEmail: "Liever mailen?",
  basedIn: "Gevestigd in",
  serviceArea: "Werkgebied",
  serviceAreaText: "Heel Nederland, en op aanvraag internationaal.",
  serviceAreaLink: "Bekijk werkgebied",
  and: "en",
  kvk: "KvK",
  jobs: "Vacatures",
  jobsText: "Op dit moment geen openstaande vacatures.",
  jobsLink: "Werken bij",
};

const en: typeof nl = {
  seoTitle: "About us and contact",
  seoDescription:
    "Meet Ivan Balkenende and the Second Shot Media team. Based in Utrecht, working throughout the Netherlands. Request a quote for photo and video of your event.",
  heroTitle: "Ivan Balkenende and team",
  whyTitle: "Why Second Shot",
  whyText:
    "At an event, everything happens once. The speech, the award presentation, the full room: there is no second take. We make sure those moments get a second life, in your event report, on LinkedIn and in the announcement of the next edition.",
  contactTitle: "Contact",
  contactText:
    "Send us the date, location, times and what you want to use the images for. Ivan will contact you personally.",
  preferEmail: "Prefer email?",
  basedIn: "Based in",
  serviceArea: "Service area",
  serviceAreaText: "Throughout the Netherlands, and internationally on request.",
  serviceAreaLink: "See service area",
  and: "and",
  kvk: "Chamber of Commerce (KvK)",
  jobs: "Vacancies",
  jobsText: "No openings at the moment.",
  jobsLink: "Work with us",
};

const text: Record<Locale, typeof nl> = { nl, en };

export function aboutMetadata(locale: Locale) {
  const { seoTitle, seoDescription } = text[locale];
  return buildPageMetadata({
    locale,
    title: seoTitle,
    description: seoDescription,
    path: "/over-en-contact/",
    image: "/og/over-ons.jpg",
  });
}

export function AboutPage({ locale }: { locale: Locale }) {
  const t = text[locale];
  const { overContactContent } = getPageContent(locale);
  const breadcrumbs = [
    { name: ui[locale].home, href: localizePath("/", locale) },
    { name: t.seoTitle, href: localizePath("/over-en-contact/", locale) },
  ];

  return (
    <div className="flex flex-col">
      <PageStructuredData breadcrumbs={breadcrumbs} faqs={overContactContent.faqs} />

      <Hero locale={locale} title={t.heroTitle} subtitle={overContactContent.definition} showCta={false} />

      <TeamSection locale={locale} />

      <section className="bg-muted py-20 md:py-28">
        <div className="container max-w-screen-2xl grid gap-10 md:grid-cols-12">
          <h2 className="display text-5xl sm:text-6xl md:col-span-5">{t.whyTitle}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-6 md:col-start-7">
            <p>{t.whyText}</p>
          </div>
        </div>
      </section>

      <section id="contact" className="container max-w-screen-2xl scroll-mt-16 py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-6 md:col-span-7">
            <h2 className="display text-5xl sm:text-6xl">{t.contactTitle}</h2>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              {t.contactText}
            </p>
            <ContactForm locale={locale} />
            <p className="text-muted-foreground">
              {t.preferEmail}{" "}
              <a
                href={OFFERTE_MAILTO}
                className="font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:decoration-4"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <dl className="space-y-5 border-t border-border pt-6 md:col-span-4 md:col-start-9 md:border-t-0 md:border-l md:pl-8 md:pt-0">
            <div>
              <dt className="text-sm text-muted-foreground">{t.basedIn}</dt>
              <dd className="text-lg">Utrecht</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">{t.serviceArea}</dt>
              <dd className="text-lg">
                {t.serviceAreaText}{" "}
                <Link href={localizePath("/werkgebied/", locale)} className="underline underline-offset-4">
                  {t.serviceAreaLink}
                </Link>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Online</dt>
              <dd className="text-lg">
                <a href={CONTACT_LINKEDIN} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  LinkedIn
                </a>
                {", "}
                <a href={CONTACT_GOOGLE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  Google
                </a>
                {` ${t.and} `}
                <a href={CONTACT_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  Instagram
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">{t.kvk}</dt>
              <dd className="text-lg">{KVK}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">{t.jobs}</dt>
              <dd className="text-lg">
                {t.jobsText}{" "}
                <Link href={localizePath("/werken-bij/", locale)} className="underline underline-offset-4">
                  {t.jobsLink}
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="container max-w-screen-2xl pb-20 md:pb-28">
        <FaqSection locale={locale} items={overContactContent.faqs} />
      </div>
    </div>
  );
}
