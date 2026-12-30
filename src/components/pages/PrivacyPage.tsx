import { Hero } from "@/components/layout/Hero";
import type { Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { BUSINESS_CITY, BUSINESS_POSTAL_CODE, BUSINESS_STREET, CONTACT_EMAIL, KVK, OFFERTE_MAILTO } from "@/lib/site";

type Section = { title: string; paragraphs?: string[]; items?: { title: string; text: string }[] };

// Describes what the site and the company really do with personal data. Update it when that changes, for example
// with a new form field, another mail or hosting service, or a tool that sets cookies.
const nl = {
  seoTitle: "Privacyverklaring",
  seoDescription:
    "Welke persoonsgegevens Second Shot Media verwerkt, waarvoor, met wie wij ze delen en welke rechten u heeft. Ook over foto's waar u op staat.",
  title: "Privacyverklaring",
  subtitle: "Welke gegevens wij verwerken, waarom, en wat u daarover te zeggen heeft.",
  sections: [
    {
      title: "Wie wij zijn",
      paragraphs: [
        `Second Shot Media is de eenmanszaak van Ivan Balkenende, gevestigd aan de ${BUSINESS_STREET}, ${BUSINESS_POSTAL_CODE} ${BUSINESS_CITY}, KvK-nummer ${KVK}. Wij zijn verantwoordelijk voor de verwerking van persoonsgegevens zoals hieronder beschreven.`,
      ],
    },
    {
      title: "Welke gegevens wij verwerken en waarvoor",
      items: [
        {
          title: "Als u contact opneemt",
          text: "Uw e-mailadres, het onderwerp, uw bericht en, als u dat invult, hoe u ons vond. Die gebruiken wij om te antwoorden en een voorstel te maken. Dat doen wij omdat u er zelf om vraagt, als stap naar een mogelijke overeenkomst.",
        },
        {
          title: "Als u ons een opdracht geeft",
          text: "Namen, contactgegevens en factuurgegevens. Die hebben wij nodig om de overeenkomst uit te voeren en om aan onze wettelijke administratieplicht te voldoen.",
        },
        {
          title: "Als u op een foto of video staat",
          text: "Wij maken beelden van evenementen in opdracht van de organisator. Mensen kunnen daarop herkenbaar zijn. De opdrachtgever ontvangt de beelden. Een selectie gebruiken wij voor ons portfolio, onze website en onze social media, op basis van ons gerechtvaardigd belang om ons werk te laten zien.",
        },
        {
          title: "Als u deze website bezoekt",
          text: "Onze hostingpartij verwerkt technische gegevens, zoals uw IP-adres, om de site te tonen en te beveiligen. Met Vercel Web Analytics zien wij welke pagina's worden bezocht, vanuit welk land en op wat voor apparaat. Die statistieken werken zonder cookies en volgen u niet naar andere websites.",
        },
      ],
    },
    {
      title: "Cookies en video's",
      paragraphs: [
        "Wij plaatsen zelf geen cookies. Op sommige pagina's staan video's van YouTube. De voorbeeldafbeelding daarvan komt van een server van Google, die daarbij uw IP-adres ontvangt. De videospeler laadt pas als u op afspelen klikt, in de privacyvriendelijke versie van YouTube. Vanaf dat moment kan Google gegevens verwerken volgens het eigen privacybeleid.",
      ],
    },
    {
      title: "Met wie wij gegevens delen",
      paragraphs: [
        "Wij verkopen uw contactgegevens niet. Wij delen gegevens alleen als dat nodig is voor ons werk of als de wet het vraagt: met Vercel (hosting en statistieken), Resend (verzending van het contactformulier), onze e-mailprovider, onze boekhouding en de freelance fotografen, videografen en editors die aan uw opdracht werken.",
        "Vercel, Resend en Google zijn Amerikaanse bedrijven en kunnen gegevens in de Verenigde Staten verwerken. Dat gebeurt op basis van het EU-US Data Privacy Framework of de standaardcontractbepalingen van de Europese Commissie.",
      ],
    },
    {
      title: "Hoe lang wij gegevens bewaren",
      paragraphs: [
        "Aanvragen bewaren wij zolang dat nodig is om uw vraag af te handelen en een eventuele opdracht uit te voeren. Facturen en de administratie daarbij bewaren wij zeven jaar, omdat de Belastingdienst dat verplicht. Beelden bewaren wij zolang dat nodig is voor de levering, ons archief en ons portfolio.",
      ],
    },
    {
      title: "Uw rechten",
      paragraphs: [
        "U kunt ons vragen welke gegevens wij van u hebben, en die laten verbeteren, verwijderen, beperken of overdragen. U kunt ook bezwaar maken tegen het gebruik ervan. Staat u herkenbaar op een foto of video op onze website of social media en wilt u dat niet, laat ons dan weten om welk beeld het gaat. Wij beoordelen elk verzoek en reageren binnen een maand.",
        "Komen wij er samen niet uit, dan kunt u een klacht indienen bij de Autoriteit Persoonsgegevens, via autoriteitpersoonsgegevens.nl.",
      ],
    },
  ] as Section[],
  contact: "Vragen of een verzoek? Mail naar",
  updated: "Laatste aanpassing: 30 december 2026",
};

const en: typeof nl = {
  seoTitle: "Privacy policy",
  seoDescription:
    "Which personal data Second Shot Media processes, why, who we share it with and what your rights are. Including photos that show you.",
  title: "Privacy policy",
  subtitle: "Which data we process, why, and what say you have in it.",
  sections: [
    {
      title: "Who we are",
      paragraphs: [
        `Second Shot Media is the sole proprietorship of Ivan Balkenende, established at ${BUSINESS_STREET}, ${BUSINESS_POSTAL_CODE} ${BUSINESS_CITY}, the Netherlands, registered with the Dutch Chamber of Commerce (KvK) under number ${KVK}. We are the controller for the personal data described below.`,
      ],
    },
    {
      title: "Which data we process, and why",
      items: [
        {
          title: "When you contact us",
          text: "Your email address, the subject, your message and, if you fill it in, how you found us. We use this to reply and to prepare a quote. We do so because you ask us to, as a step towards a possible agreement.",
        },
        {
          title: "When you hire us",
          text: "Names, contact details and invoice details. We need these to carry out the agreement and to meet our legal bookkeeping obligations.",
        },
        {
          title: "When you appear in a photo or video",
          text: "We take photos and film at events for the organiser. People may be recognisable in them. The client receives the images. We use a selection for our portfolio, website and social media, based on our legitimate interest in showing our work.",
        },
        {
          title: "When you visit this website",
          text: "Our hosting provider processes technical data, such as your IP address, to show and secure the site. Vercel Web Analytics shows us which pages are visited, from which country and on what kind of device. These statistics work without cookies and do not follow you to other websites.",
        },
      ],
    },
    {
      title: "Cookies and videos",
      paragraphs: [
        "We do not set any cookies ourselves. Some pages contain YouTube videos. Their preview image comes from a Google server, which receives your IP address. The video player only loads when you press play, in YouTube's privacy-enhanced version. From then on Google may process data under its own privacy policy.",
      ],
    },
    {
      title: "Who we share data with",
      paragraphs: [
        "We do not sell your contact details. We only share data when our work or the law requires it: with Vercel (hosting and statistics), Resend (sending the contact form), our email provider, our bookkeeping and the freelance photographers, videographers and editors who work on your assignment.",
        "Vercel, Resend and Google are American companies and may process data in the United States. They do so under the EU-US Data Privacy Framework or the standard contractual clauses of the European Commission.",
      ],
    },
    {
      title: "How long we keep data",
      paragraphs: [
        "We keep enquiries for as long as we need them to handle your question and carry out any assignment. We keep invoices and the related records for seven years, as Dutch tax law requires. We keep images for as long as we need them for delivery, our archive and our portfolio.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You can ask us which data we hold about you, and have it corrected, deleted, restricted or transferred. You can also object to its use. If you are recognisable in a photo or video on our website or social media and do not want that, let us know which image it is. We assess every request and reply within one month.",
        "If we cannot work it out together, you can file a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens), at autoriteitpersoonsgegevens.nl.",
      ],
    },
  ],
  contact: "A question or a request? Email",
  updated: "Last updated: 30 December 2026",
};

const text: Record<Locale, typeof nl> = { nl, en };

export function privacyMetadata(locale: Locale) {
  const { seoTitle, seoDescription } = text[locale];
  return buildPageMetadata({ locale, title: seoTitle, description: seoDescription, path: "/privacy/" });
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  const t = text[locale];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero locale={locale} title={t.title} subtitle={t.subtitle} showCta={false} />

      <section className="container py-16 px-6 md:px-12 max-w-4xl mx-auto">
        <div className="max-w-none space-y-8">
          {t.sections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h2 className="text-xl font-bold">{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {section.items?.map((item) => (
                <div key={item.title}>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          ))}

          <p>
            {t.contact}{" "}
            <a href={OFFERTE_MAILTO} className="underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
            .
          </p>

          <p className="pt-8 text-sm text-muted-foreground">{t.updated}</p>
        </div>
      </section>
    </div>
  );
}
