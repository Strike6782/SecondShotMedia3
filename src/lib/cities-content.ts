import { cityTexts } from "@/lib/en/cities-content";
import { localizePath, type Locale } from "@/lib/i18n";
import type { ContentSection, FaqItem, RelatedLink } from "@/lib/types";

// City-specific content for SEO landing pages (local proof and unique copy).
// Only list work that was really made in that city: a page with own photos and video is worth far more
// than the same text with another city name.
// The English texts are in src/lib/en/cities-content.ts: change both when you change a text here.
export type CityContent = {
  slug: string;
  highlight: string;
  localProof?: string;
  /** Well-known event venues in the city, mentioned as examples (not as past clients). */
  venues?: string[];
  /** Replaces the standard heading and introduction at the top of the page. */
  heroTitle?: string;
  heroSubtitle?: string;
  seoTitle?: string;
  seoDescription?: string;
  /** Work made in this city. Photos as "folder/file.jpg", videos by id from content/portfolio.json. */
  work?: { intro: string; photos?: string[]; videoIds?: string[] };
  /** Extra text about working in this city. */
  sections?: ContentSection[];
  /** Questions about this city, shown before the general ones. */
  faqs?: FaqItem[];
  related?: RelatedLink[];
};

/** The parts of a city page that are written per language; photos and videos are shared. */
export type CityText = Omit<CityContent, "slug" | "work"> & { workIntro?: string };

const cityContentMap: Record<string, CityContent> = {
  utrecht: {
    slug: "utrecht",
    highlight: "Onze thuisbasis. Beurzen in de Jaarbeurs, congressen en bedrijfsfeesten in de stad.",
    localProof:
      "Vanuit Utrecht werken wij voor beurzen in de Jaarbeurs, congressen en bedrijfsfeesten in de stad. Kort op de bal, ook bij vroege opbouw.",
    venues: ["de Jaarbeurs", "Munthuys", "TivoliVredenburg", "het Beatrix Theater"],
    // This page is about photography; /videograaf-utrecht/ is the one for video. That keeps them from competing in Google.
    heroTitle: "Eventfotograaf in Utrecht",
    heroSubtitle:
      "Fotografie van beurzen, congressen, bedrijfsfeesten en festivals in Utrecht. De eerste foto's nog dezelfde dag, het volledige album binnen 24 uur.",
    seoTitle: "Eventfotograaf Utrecht voor beurs, congres en bedrijfsfeest",
    seoDescription:
      "Eventfotograaf in Utrecht voor beurzen, congressen en bedrijfsfeesten, zoals vakbeurs WoTS in de Jaarbeurs. Eerste foto's dezelfde dag, album binnen 24 uur.",
    work: {
      intro:
        "In de Jaarbeurs legden wij in 2026 vakbeurs WoTS vast, in foto en video. Een selectie van de beursvloer en de aftermovie.",
      photos: [
        "zakelijk/WoTS-2026-Algemeen---Second-Shot-Media---2.jpg",
        "zakelijk/WoTS-2026-Industry---Second-Shot-Media---20.jpg",
        "zakelijk/WoTS-2026-Laboratory---Second-Shot-Media---36.jpg",
      ],
      videoIds: ["4VctvA3SmZA", "aNZTnpKJAdg"],
    },
    sections: [
      {
        title: "Second Shot Media in het kort",
        items: [
          {
            title: "Ervaring",
            text: "7 jaar actief, met meer dan 220 vastgelegde events, tot 50.000 bezoekers.",
          },
          {
            title: "Werk in Utrecht",
            text: "Vakbeurs WoTS 2026 in de Jaarbeurs en Nico Campus 2026 in Munthuys, waar wij als partner vermeld staan.",
          },
          {
            title: "Levering",
            text: "Eerste selectie foto's dezelfde dag, het volledige bewerkte album binnen 24 uur.",
          },
          {
            title: "Aanspreekpunt",
            text: "Oprichter Ivan Balkenende, met een vaste poule fotografen, videografen en editors voor grotere events.",
          },
        ],
      },
      {
        title: "Uw eventfotograaf in Utrecht",
        paragraphs: [
          "Utrecht is onze thuisbasis. Vanuit de stad zijn wij snel op locatie, ook als de opbouw vroeg begint. Wij fotograferen beurzen, congressen, seminars, netwerkborrels, jubilea en personeelsfeesten, rustig en zonder flits waar dat kan.",
          "U ontvangt dezelfde dag een eerste selectie en binnen 24 uur het volledige album. Bij meerdere zalen of hallen tegelijk zetten wij per locatie een fotograaf in, met één aanspreekpunt voor u.",
        ],
      },
      {
        title: "Ook video erbij?",
        paragraphs: [
          "Naast de foto's maken wij aftermovies, recaps, interviews en verticale reels. Wilt u uw locatie of event in één vloeiend shot laten zien, dan vliegen wij met een FPV-drone, als de regels en de plek dat toelaten.",
          "Foto en video boekt u los of samen. Bij een combinatie werken fotograaf en videograaf volgens hetzelfde draaiboek, zodat zij elkaar niet in de weg staan.",
        ],
      },
      {
        title: "Ook in de regio",
        paragraphs: [
          "Wij werken in de hele provincie Utrecht, van Amersfoort en Zeist tot Nieuwegein, Houten en Woerden. In Amersfoort legden wij onder andere Koningsdag, Bevrijdingsdag en Dias Latinos op het Hof vast. Ook speelhallen, experience centers, musea en andere dagjes uit in de regio kunnen bij ons terecht.",
        ],
      },
    ],
    faqs: [
      {
        question: "Zijn jullie fotograaf en videograaf?",
        answer:
          "Ja. Second Shot Media doet beide. Voor events waar foto en video tegelijk nodig zijn, komen wij met een aparte fotograaf en videograaf.",
      },
      {
        question: "Fotograferen jullie in de Jaarbeurs Utrecht?",
        answer:
          "Ja. In 2026 legden wij er vakbeurs WoTS vast, met foto's, een aftermovie en een welkomstvideo voor bezoekers.",
      },
    ],
    related: [
      { label: "Fotograaf in Utrecht voor zakelijke evenementen", href: "/fotograaf-utrecht/" },
      { label: "Videograaf in Utrecht voor zakelijke evenementen", href: "/videograaf-utrecht/" },
      { label: "Vakbeurs WoTS 2026 in de Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "Speelhallen, experience centers en indoor leisure", href: "/indoor-leisure-fotograaf-videograaf/" },
      { label: "Beursfotograaf en congresfotograaf", href: "/beurs-en-congresfotograaf/" },
      { label: "Zakelijke events en bedrijfsfeesten", href: "/zakelijke-evenementen/" },
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
    ],
  },
  amsterdam: {
    slug: "amsterdam",
    highlight: "Congressen, bedrijfsfeesten en festivals, onder andere tijdens ADE.",
    localProof: "In Amsterdam werkten wij onder andere tijdens ADE.",
    venues: ["RAI Amsterdam", "de Beurs van Berlage", "de Ziggo Dome"],
    work: {
      intro: "Een promovideo voor een dj, gefilmd tijdens Amsterdam Dance Event.",
      videoIds: ["i6PQazSqF7Y"],
    },
    related: [
      { label: "Beursfotograaf en congresfotograaf", href: "/beurs-en-congresfotograaf/" },
      { label: "Foto en video voor festivals", href: "/festivals/" },
    ],
  },
  rotterdam: {
    slug: "rotterdam",
    highlight: "Congressen, beurzen en bedrijfsfeesten in Rotterdam en de regio.",
    localProof: "Voor events in Rotterdam zijn wij vanuit Utrecht snel ter plaatse, ook voor vroege starts.",
    venues: ["Rotterdam Ahoy", "De Doelen", "de SS Rotterdam"],
  },
  "den-haag": {
    slug: "den-haag",
    highlight: "Congressen, conferenties en bedrijfsfeesten in Den Haag.",
    localProof: "Voor congressen en conferenties in Den Haag leveren wij sprekersfoto's en recapvideo's.",
    venues: ["het World Forum", "het Kurhaus"],
  },
  amersfoort: {
    slug: "amersfoort",
    highlight: "Festivals, publieksevenementen en bedrijfsfeesten in Amersfoort en omgeving.",
    localProof: "Op een kwartier van onze basis in Utrecht.",
    venues: ["De Flint", "de Prodentfabriek"],
    seoDescription:
      "Eventfotograaf en videograaf in Amersfoort. Wij legden onder andere Koningsdag, Bevrijdingsdag en Dias Latinos op het Hof vast. Album binnen 24 uur.",
    work: {
      intro: "Koningsdag, Bevrijdingsdag en Dias Latinos op het Hof, midden in de binnenstad van Amersfoort.",
      photos: [
        "festivals/Koningsdag-Hof---Second-Shot-Media-20250425-3.jpg",
        "festivals/Koningsdag-Hof---Second-Shot-Media-20250426-22.jpg",
        "festivals/Hof-bevrijdingsdag-2026---Second-Shot-Media-16.jpg",
        "festivals/Hof-bevrijdingsdag---Second-Shot-Media-20250505-79.jpg",
        "festivals/Hof-Dias-Latinos---Second-Shot-Media-20250704-45.jpg",
        "festivals/Hof-Dias-Latinos---Second-Shot-Media-20250704-55.jpg",
      ],
    },
    faqs: [
      {
        question: "Welke events legden jullie vast in Amersfoort?",
        answer: "Onder andere Koningsdag, Bevrijdingsdag en Dias Latinos op het Hof.",
      },
    ],
    related: [
      { label: "Foto en video voor festivals", href: "/festivals/" },
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
    ],
  },
  vlaardingen: {
    slug: "vlaardingen",
    highlight: "Publieksevenementen en Halloween Vlaardingen, in de regio Rotterdam.",
    localProof: "Wij werken al jaren voor evenementen in Vlaardingen, zoals Halloween Vlaardingen.",
    seoDescription:
      "Eventfotograaf en videograaf in Vlaardingen, onder andere voor Halloween Vlaardingen. Foto, aftermovies en FPV-drone voor uw event.",
    work: {
      intro: "De aftermovies die wij maakten van Halloween Vlaardingen.",
      videoIds: ["TJSVyBQ2myU", "YEwFVZvs5fg"],
    },
    related: [
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
      { label: "Content voor pretparken en seizoensevents", href: "/pretparken/" },
    ],
  },
  nijmegen: {
    slug: "nijmegen",
    highlight: "Congressen, bedrijfsfeesten en festivals in Nijmegen en Gelderland.",
    venues: ["De Vereeniging", "het Goffertpark"],
  },
  arnhem: {
    slug: "arnhem",
    highlight: "Festivals, bedrijfsfeesten en congressen in Arnhem en Gelderland.",
    venues: ["het GelreDome", "Musis"],
  },
  haarlem: {
    slug: "haarlem",
    highlight: "Bedrijfsfeesten en zakelijke bijeenkomsten in Haarlem en Noord-Holland.",
    venues: ["de Philharmonie Haarlem"],
  },
  leiden: {
    slug: "leiden",
    highlight: "Congressen, wetenschappelijke conferenties en bedrijfsfeesten in Leiden.",
    venues: ["de Stadsgehoorzaal"],
  },
  almere: {
    slug: "almere",
    highlight: "Beurzen, bedrijfsfeesten en publieksevenementen in Almere en Flevoland.",
  },
  ede: {
    slug: "ede",
    highlight: "Congressen en bedrijfsfeesten in Ede en de Veluwe.",
  },
  apeldoorn: {
    slug: "apeldoorn",
    highlight: "Bedrijfsfeesten en congressen in Apeldoorn en Oost-Nederland.",
    venues: ["Orpheus"],
  },
  zwolle: {
    slug: "zwolle",
    highlight: "Festivals, beurzen en bedrijfsfeesten in Zwolle en Overijssel.",
    venues: ["de IJsselhallen"],
  },
  hilversum: {
    slug: "hilversum",
    highlight: "Bedrijfsfeesten en mediabijeenkomsten in Hilversum en het Gooi.",
    venues: ["het Media Park"],
  },
};

export function getCityContent(slug: string, locale: Locale): CityContent | undefined {
  const content = cityContentMap[slug];
  if (!content || locale === "nl") return content;

  const text = cityTexts[slug];
  if (!text) throw new Error(`Engelse tekst ontbreekt voor ${slug} (src/lib/en/cities-content.ts)`);
  const { workIntro, related, ...rest } = text;
  return {
    slug,
    ...rest,
    work: content.work && workIntro ? { ...content.work, intro: workIntro } : undefined,
    related: related?.map((link) => ({ ...link, href: localizePath(link.href, "en") })),
  };
}
