import type { BranchConfig } from "@/lib/branches";

// Pages for one specific service people search for. They use the same template as the event types
// in branches.ts, but pick their own photos and videos and do not appear in the main menu.
export type ServicePageConfig = BranchConfig & {
  /** Photos as "folder/file.jpg" under public/gallery/. */
  photos: string[];
  /** Video ids from content/portfolio.json, in display order. */
  videoIds: string[];
};

export const servicePages: ServicePageConfig[] = [
  {
    slug: "beurs-en-congresfotograaf",
    href: "/beurs-en-congresfotograaf/",
    title: "Beurs- en congresfotografie",
    navLabel: "Beurs en congres",
    seoTitle: "Beursfotograaf en congresfotograaf",
    seoDescription:
      "Beursfotograaf en congresfotograaf uit Utrecht. Beursvloer, stands en sprekers in foto en video. Eerste selectie dezelfde dag, volledig album binnen 24 uur.",
    summary: "Beursvloer, stands, sprekers en netwerkmomenten in foto en video.",
    heroTitle: "Beursfotograaf en congresfotograaf",
    heroSubtitle:
      "Beursvloer, stands, sprekers en gesprekken, vastgelegd door één team. De eerste beelden ontvangt u nog dezelfde dag.",
    heroImage: "/gallery/zakelijk/WoTS-2026-Laboratory---Second-Shot-Media---36.jpg",
    heroImageAlt: "Bezoekers bij een stand op vakbeurs WoTS 2026 in de Jaarbeurs Utrecht",
    introTitle: "Laat zien hoe vol het was, en waar het over ging.",
    introParagraphs: [
      "Een beurs of congres verkoopt u een jaar vooruit. Exposanten willen zien dat er bezoekers waren, sprekers willen een goede foto en sponsors willen hun naam in beeld. Daarom fotograferen wij niet alleen overzichten, maar ook de gesprekken op de stand, de zaal tijdens een presentatie en de momenten tussen het programma door.",
      "In 2026 legden wij vakbeurs WoTS vast in de Jaarbeurs in Utrecht, met onder andere World of Electronics, World of Industry en World of Laboratory. Naast de foto's maakten wij een aftermovie, een uitgebreide aftermovie en een welkomstvideo voor bezoekers. Het resultaat ziet u hieronder.",
      "Vooraf krijgt iedereen in het team hetzelfde draaiboek, met sprekers, sponsors en onderdelen die niet mogen ontbreken. Bij meerdere zalen of hallen zetten wij per locatie een fotograaf of videograaf in. U houdt één aanspreekpunt.",
    ],
    deliverables: [
      "Overzichten van beursvloer, plenaire zaal en breakouts",
      "Sprekers en panels, zonder flits waar mogelijk",
      "Stands met bezoekers, demonstraties en gesprekken",
      "Netwerkborrel, ontvangst en registratie",
      "Mappen per stand, spreker of sponsor op verzoek",
      "Aftermovie, sprekershighlights en korte interviews",
    ],
    photos: [
      "zakelijk/WoTS-Overzicht---Second-Shot-Media---5.jpg",
      "zakelijk/WoTS-2026-Electronics---Second-Shot-Media---31.jpg",
      "zakelijk/WoTS-2026-Algemeen---Second-Shot-Media---2.jpg",
      "zakelijk/Cybersec---Second-Shot-Media-7.jpg",
      "zakelijk/Cybersec---Second-Shot-Media-5.jpg",
      "zakelijk/WoTS-2026-Industry---Second-Shot-Media---75.jpg",
      "zakelijk/Nico-Campus-2026---Second-Shot-Media-97.jpg",
      "zakelijk/Nico-Campus-2026---Second-Shot-Media-157.jpg",
      "zakelijk/WoTS-2026-Laboratory---Second-Shot-Media---83.jpg",
    ],
    videoIds: ["4VctvA3SmZA", "vxyrHKqrdY4", "aNZTnpKJAdg", "9MI7c_85K7A"],
    faqs: [
      {
        question: "Werken jullie ook voor exposanten of alleen voor de organisatie?",
        answer:
          "Voor allebei. Als exposant kunt u ons inhuren voor foto en video van uw stand. Als organisatie laat u de hele beurs vastleggen, met op verzoek een map per stand.",
      },
      {
        question: "Kunnen wij tijdens de beurs of het congres al foto's delen?",
        answer:
          "Ja. U ontvangt dezelfde dag een eerste selectie, zodat u kunt posten terwijl het event nog loopt of net voorbij is. Het volledige album volgt binnen 24 uur.",
      },
      {
        question: "Fotograferen jullie in de Jaarbeurs?",
        answer:
          "Ja. In 2026 legden wij er vakbeurs WoTS vast in foto en video. Wij zijn gevestigd in Utrecht en werken ook in beurshallen en congreslocaties in de rest van Nederland.",
      },
      {
        question: "Hoeveel fotografen heeft een beurs of congres nodig?",
        answer:
          "Dat hangt af van het aantal zalen of hallen dat tegelijk loopt en van het programma. Stuur ons het programma, dan adviseren wij hoeveel mensen er nodig zijn.",
      },
      {
        question: "Kunnen jullie met een FPV-drone door de beurshal vliegen?",
        answer:
          "Vaak wel, bijvoorbeeld voor de opening of tijdens een afgesproken moment. Wij stemmen vooraf met de locatie af wat mogelijk en veilig is.",
      },
    ],
    related: [
      { label: "Zakelijke events en bedrijfsfeesten", href: "/zakelijke-evenementen/" },
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
      { label: "Eventfotograaf in Utrecht", href: "/evenementen-fotograaf-videograaf-utrecht/" },
    ],
  },
  {
    slug: "aftermovie-laten-maken",
    href: "/aftermovie-laten-maken/",
    title: "Aftermovies",
    navLabel: "Aftermovie",
    seoTitle: "Aftermovie laten maken van uw event",
    seoDescription:
      "Aftermovie laten maken van uw beurs, bedrijfsfeest of festival? Van draaiboek tot montage met één aanspreekpunt, liggend en verticaal, met FPV-drone als optie.",
    summary: "Aftermovies van beurzen, bedrijfsfeesten, festivals en publieksevenementen.",
    heroTitle: "Aftermovie laten maken van uw event",
    heroSubtitle:
      "Voor beurzen, bedrijfsfeesten, festivals en publieksevenementen. Gefilmd en gemonteerd door één team, liggend en verticaal.",
    heroImage: "/gallery/festivals/Koningsdag-Hof---Second-Shot-Media-20250425-3.jpg",
    heroImageAlt: "Vol plein voor het podium tijdens Koningsdag op het Hof in Amersfoort",
    introTitle: "Een goede aftermovie werkt voor uw volgende editie.",
    introParagraphs: [
      "Wie er was, deelt hem. Wie er niet was, ziet wat hij miste. Daarom begint een aftermovie bij ons met de vraag waar u hem voor gebruikt: kaartverkoop, werving van exposanten en sponsors, interne communicatie of social media. Dat bepaalt wat wij filmen, hoe lang de video wordt en welke versies u krijgt.",
      "Wij maakten aftermovies van onder andere vakbeurs WoTS in de Jaarbeurs Utrecht, Halloween Vlaardingen, Halloween Rosmalen en de World Scout Jamboree in Zuid-Korea. Hieronder bekijkt u ze.",
      "De montage doen wij zelf, op gelicenseerde muziek, zodat u de video zonder zorgen online zet. Wilt u een shot dat blijft hangen? Dan openen wij met een FPV-vlucht door uw locatie of over het terrein, als de regels en de plek dat toelaten.",
    ],
    deliverables: [
      "Aftermovie voor website, YouTube en groot scherm (16:9)",
      "Korte verticale versies voor Reels, TikTok en Stories (9:16)",
      "Gelicenseerde muziek",
      "Eén revisieronde inbegrepen",
      "Ondertiteling in het Nederlands of Engels, op verzoek",
      "FPV-dronebeelden en interviews als aanvulling",
    ],
    photos: [],
    videoIds: [
      "TJSVyBQ2myU",
      "4VctvA3SmZA",
      "5esMJo_vDig",
      "TpxAfFtekbw",
      "9MI7c_85K7A",
      "K5gq4xvPur8",
      "vxyrHKqrdY4",
      "YEwFVZvs5fg",
    ],
    process: {
      title: "Zo maken wij uw aftermovie",
      steps: [
        {
          when: "Vooraf",
          title: "Doel en draaiboek",
          text: "Wij bespreken waar u de video voor gebruikt en welke momenten er zeker in moeten.",
        },
        {
          when: "Op de dag",
          title: "Filmen",
          text: "Opbouw, aankomst, programma, publiek en sfeer. Bij meerdere podia of zalen met meer videografen.",
        },
        {
          when: "Na het event",
          title: "Montage",
          text: "Wij monteren op muziek die bij uw event past, in de kleuren en stijl van uw organisatie.",
        },
        {
          when: "In overleg",
          title: "Revisie en levering",
          text: "U geeft feedback op de eerste versie. Daarna ontvangt u de video in alle afgesproken formaten.",
        },
      ],
    },
    faqs: [
      {
        question: "Wat kost een aftermovie?",
        answer:
          "Dat hangt af van de duur van uw event, het aantal videografen, de versies die u nodig heeft en of er een FPV-drone bij komt. U ontvangt vooraf een offerte op maat.",
      },
      {
        question: "Hoe lang duurt een aftermovie?",
        answer:
          "Voor social media werkt een korte versie van ongeveer een minuut het best. Voor uw website of een presentatie mag het langer. Vaak maken wij beide uit dezelfde opnames.",
      },
      {
        question: "Wanneer is de aftermovie klaar?",
        answer:
          "De oplevertermijn spreken wij per project met u af. Heeft u een deadline, bijvoorbeeld de start van de kaartverkoop, laat het vooraf weten. Dan plannen wij de montage daaromheen.",
      },
      {
        question: "Kunnen wij de aftermovie combineren met foto's?",
        answer:
          "Ja. Dan werken fotograaf en videograaf volgens hetzelfde draaiboek. De foto's ontvangt u binnen 24 uur, met een eerste selectie nog dezelfde dag.",
      },
      {
        question: "Mogen wij de muziek overal gebruiken?",
        answer:
          "Wij gebruiken gelicenseerde muziek. In het voorstel leggen wij vast waar u de video voor mag gebruiken, bijvoorbeeld uw website, social media en presentaties.",
      },
    ],
    related: [
      { label: "FPV-dronevideo", href: "/fpv-drone/" },
      { label: "Foto en video voor festivals", href: "/festivals/" },
      { label: "Beursfotograaf en congresfotograaf", href: "/beurs-en-congresfotograaf/" },
    ],
  },
];

export function getServicePage(slug: string): ServicePageConfig {
  const page = servicePages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Onbekende dienstpagina: ${slug}`);
  return page;
}
