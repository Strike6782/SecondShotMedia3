import { branchTexts } from "@/lib/en/branches";
import { localizePath, type Locale } from "@/lib/i18n";
import type { DayStep } from "@/lib/page-content";
import type { BranchLogo, BranchTestimonial, ContentSection, FaqItem, RelatedLink } from "@/lib/types";

// Categories: marketing copy, SEO and page images, in Dutch. The English texts are in src/lib/en/branches.ts:
// change both when you change a text here.
// Portfolio media (video's, foto-albums) staat in content/portfolio.json.
//
// Testimonials: voeg per categorie echte quotes toe zodra een klant toestemming geeft, bijvoorbeeld:
//   testimonials: [{ quote: "…", author: "Naam", role: "Functie, Organisatie" }]
// De sectie verschijnt automatisch zodra er minimaal één testimonial staat.
export type BranchConfig = {
  slug: string;
  href: string;
  title: string;
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  /** One sentence for overview cards (home, city pages). */
  summary: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  /** The hero photo shows people whose faces must stay visible above the text. */
  heroPortrait?: boolean;
  introTitle: string;
  introParagraphs: string[];
  deliverables: string[];
  /** Extra text blocks below the deliverables. */
  sections?: ContentSection[];
  faqs: FaqItem[];
  /** Replaces the standard event-day timeline when this category works differently. */
  process?: { title: string; steps: DayStep[] };
  /** Show the vertical reels from content/leisure-reels.json. */
  showReels?: boolean;
  logos?: BranchLogo[];
  testimonials?: BranchTestimonial[];
  /** Links to related pages, shown above the questions. */
  related?: RelatedLink[];
};

/** The parts of a page that are written per language; photos, videos and logos are shared. */
export type BranchText = Pick<
  BranchConfig,
  | "title"
  | "navLabel"
  | "seoTitle"
  | "seoDescription"
  | "summary"
  | "heroTitle"
  | "heroSubtitle"
  | "heroImageAlt"
  | "introTitle"
  | "introParagraphs"
  | "deliverables"
  | "faqs"
> &
  Partial<Pick<BranchConfig, "sections" | "process" | "testimonials" | "related">>;

/** Puts the English texts on a Dutch page config. Optional parts without English text are left out. */
export function toEnglish<T extends BranchConfig>(page: T, texts: Record<string, BranchText>): T {
  const text = texts[page.slug];
  if (!text) throw new Error(`Engelse tekst ontbreekt voor ${page.slug} (map src/lib/en)`);
  return {
    ...page,
    sections: undefined,
    process: undefined,
    testimonials: undefined,
    ...text,
    href: localizePath(page.href, "en"),
    related: text.related?.map((link) => ({ ...link, href: localizePath(link.href, "en") })),
  };
}

const branches: BranchConfig[] = [
  {
    slug: "zakelijke-evenementen",
    related: [
      { label: "Beursfotograaf en congresfotograaf", href: "/beurs-en-congresfotograaf/" },
      { label: "Videograaf in Utrecht", href: "/videograaf-utrecht/" },
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
      { label: "Vakbeurs WoTS 2026 in de Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "Fotograaf in Utrecht", href: "/fotograaf-utrecht/" },
    ],
    href: "/zakelijke-evenementen/",
    title: "Zakelijke events en bedrijfsfeesten",
    navLabel: "Zakelijk",
    seoTitle: "Fotograaf voor zakelijke events en bedrijfsfeesten",
    seoDescription:
      "Foto en video voor beurzen, congressen, personeelsfeesten en jubilea, van sprekers tot dansvloer. Eerste selectie dezelfde dag, album binnen 24 uur.",
    summary:
      "Beurzen, congressen, personeelsfeesten en jubilea. Van de sprekers overdag tot de volle dansvloer 's avonds.",
    heroTitle: "Foto en video voor zakelijke events en bedrijfsfeesten",
    heroSubtitle:
      "Beurzen, congressen, seminars, personeelsfeesten, jubilea en awards. Rustig en zonder flits vastgelegd, met de eerste beelden nog dezelfde dag.",
    heroImage: "/gallery/zakelijk/WoTS-Overzicht---Second-Shot-Media---5.jpg",
    heroImageAlt: "Volle beurshal tijdens vakbeurs WoTS 2026 in de Jaarbeurs Utrecht",
    introTitle: "Het event duurt een dag. De beelden gebruikt u het hele jaar.",
    introParagraphs: [
      "In het verslag, op LinkedIn, in de nieuwsbrief, op het intranet en bij het werven van sprekers, exposanten, sponsors en nieuwe collega's. Daarom leggen wij niet alleen de volle zaal vast, maar ook de gesprekken, de stands, de speeches en de spontane momenten op de dansvloer.",
      "Vooraf nemen wij het programma en uw huisstijl met u door en bepalen wij per onderdeel wat belangrijk is. Bij meerdere zalen of hallen tegelijk zetten wij per locatie een fotograaf in, met één aanspreekpunt voor u. Ook in donkere zalen en tijdens avondprogramma's leveren wij scherpe, sfeervolle beelden. Wij werken onder andere in de Jaarbeurs in Utrecht en op eventlocaties door heel Nederland.",
    ],
    deliverables: [
      "Sprekers op het podium en tijdens vragenrondes",
      "Standbezoek en gesprekken op de beursvloer",
      "Netwerkmomenten, workshops en sponsors",
      "Speeches, uitreikingen en de volle dansvloer bij bedrijfsfeesten",
      "Eerste selectie dezelfde dag, volledig album binnen 24 uur",
      "Recapvideo, aftermovie, sprekershighlights en interviews",
    ],
    faqs: [
      {
        question: "Storen jullie tijdens presentaties?",
        answer:
          "Nee. Wij werken zonder flits, kennen het programma en spreken vooraf vaste posities af. Sprekers en publiek merken weinig van ons.",
      },
      {
        question: "Kunnen jullie meerdere zalen of hallen tegelijk vastleggen?",
        answer:
          "Ja. Wij zetten per zaal of hal een fotograaf of videograaf in. Iedereen werkt in dezelfde stijl, u houdt één aanspreekpunt en ontvangt alles in één album.",
      },
      {
        question: "Kunnen exposanten en sponsors de foto's ook gebruiken?",
        answer:
          "Ja, als u dat wilt. In het voorstel leggen wij vast wie de beelden mag gebruiken. Op verzoek leveren wij mappen per stand of sponsor.",
      },
      {
        question: "Wat als collega's niet op de foto willen?",
        answer:
          "Dat respecteren wij. Wie niet op de foto wil, kan dat aangeven bij de fotograaf. Foto's verwijderen wij achteraf op verzoek.",
      },
      {
        question: "Houden jullie rekening met onze huisstijl?",
        answer:
          "Ja. Stuur ons vooraf uw huisstijl en eventueel voorbeeldbeelden. Wij stemmen de kleurbewerking en de selectie daarop af.",
      },
      {
        question: "Hoe ver vooruit moet ik boeken?",
        answer:
          "Neem zo snel mogelijk contact op. Dan is er genoeg tijd om in alle rust te briefen en een team samen te stellen.",
      },
    ],
  },
  {
    slug: "fpv-drone",
    related: [
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
      { label: "Content voor pretparken", href: "/pretparken/" },
      { label: "Foto en video voor festivals", href: "/festivals/" },
    ],
    href: "/fpv-drone/",
    title: "FPV-drone",
    navLabel: "FPV-drone",
    seoTitle: "FPV-dronevideo laten maken voor events en locaties",
    seoDescription:
      "FPV-dronevideo laten maken van uw event, pretpark of locatie? Vloeiende vluchten in één shot, binnen en buiten, door een piloot met vliegbewijs A1, A2 en A3.",
    summary: "Vloeiende vluchten door uw locatie, over het terrein of door een attractie, in één shot.",
    heroTitle: "FPV-dronevideo die blijft hangen",
    heroSubtitle:
      "Vloeiende vluchten door een beurshal, over een festivalterrein, langs een vuurwerkshow of dwars door een attractie. Beelden die met een gewone camera niet lukken.",
    heroImage: "/images/fpv-drone.jpg",
    heroImageAlt: "Ivan met FPV-bril en drone",
    introTitle: "Eén vlucht laat zien wat tien losse shots niet vertellen.",
    introParagraphs: [
      "Een FPV-drone vliegt waar een gewone drone niet komt: laag over het publiek, door deuren en hallen en vlak langs een attractie. Zo neemt u de kijker in één doorlopende shot mee door uw locatie of event. Ideaal als opener van een aftermovie, als blikvanger op social media of als losse video voor uw website.",
      "Ivan heeft de Europese vliegbewijzen A1, A2 en A3 en is op de hoogte van de regelgeving rondom dronevliegen. Vooraf bespreken wij wat u wilt laten zien en wat volgens de regels en op uw locatie mogelijk is. Buiten is vliegen ook afhankelijk van het weer: bij harde wind, regen of mist vliegen wij niet. Wij vliegen bij events, festivals, pretparken en bedrijfslocaties, als losse opdracht of als aanvulling op foto en video.",
    ],
    deliverables: [
      "One-shot vluchten door gebouwen, hallen en locaties",
      "Vluchten over festivalterreinen, podia en publiek",
      "On-ride shots door en langs attracties",
      "Dronebeelden van vuurwerk- en lichtshows",
      "Losse FPV-video of verwerkt in uw aftermovie",
      "Gecertificeerd piloot met vliegbewijs A1, A2 en A3",
    ],
    process: {
      title: "Zo werkt een FPV-opname",
      steps: [
        {
          when: "Vooraf",
          title: "Plan en route",
          text: "Wij bespreken wat u wilt laten zien en stippelen een route uit die past bij uw locatie.",
        },
        {
          when: "Vooraf",
          title: "Regels en veiligheid",
          text: "Met vliegbewijs A1, A2 en A3 controleren wij wat op uw locatie is toegestaan en maken wij afspraken over veiligheid en publiek.",
        },
        {
          when: "Op de dag",
          title: "Vliegen",
          text: "Als het weer het toelaat, vliegen wij de route meerdere keren, zodat er altijd een vloeiende, bruikbare take tussen zit.",
        },
        {
          when: "Na de opname",
          title: "Montage",
          text: "U ontvangt een gemonteerde video, liggend of verticaal, of de beelden verwerkt in uw aftermovie.",
        },
      ],
    },
    faqs: [
      {
        question: "Wat is het verschil met een gewone drone?",
        answer:
          "Een gewone drone filmt vooral rustig van bovenaf. Een FPV-drone is wendbaar en vliegt dichtbij: door ruimtes, laag over een terrein of langs een attractie, in één vloeiende beweging.",
      },
      {
        question: "Mogen jullie overal vliegen?",
        answer:
          "Niet overal. Ivan heeft de vliegbewijzen A1, A2 en A3 en kent de regelgeving rondom dronevliegen. Wij bespreken vooraf wat volgens de regels en op uw locatie mogelijk is, en stemmen af met de locatie en eventuele beveiliging.",
      },
      {
        question: "Is vliegen afhankelijk van het weer?",
        answer:
          "Ja. Bij harde wind, regen of mist vliegen wij buiten niet, voor de veiligheid en de kwaliteit van de beelden. Wij houden de weersverwachting vooraf in de gaten en spreken samen een uitwijkmoment of alternatief af. Binnen vliegen is niet afhankelijk van het weer.",
      },
      {
        question: "Kunnen jullie ook binnen vliegen?",
        answer:
          "Ja. Juist binnen, bijvoorbeeld door een beurshal, fabriek of kantoor, levert FPV bijzondere beelden op.",
      },
      {
        question: "Kan FPV gecombineerd worden met foto en video?",
        answer:
          "Ja. FPV is los te boeken of als aanvulling op een foto- en videoreportage, bijvoorbeeld als opener van uw aftermovie.",
      },
    ],
  },
  {
    slug: "festivals",
    related: [
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
      { label: "FPV-dronevideo", href: "/fpv-drone/" },
      { label: "Eventfotograaf in Amersfoort", href: "/evenementen-fotograaf-videograaf-amersfoort/" },
    ],
    href: "/festivals/",
    title: "Festivals en publieksevenementen",
    navLabel: "Festivals",
    seoTitle: "Festivalfotograaf en aftermovie",
    seoDescription:
      "Fotografie, aftermovies en FPV-dronebeelden voor festivals, stadsevenementen, gala's en grote internationale events. Ervaring met events tot 50.000 bezoekers.",
    summary: "Podium, publiek en sfeer, van stadsfeest en gala tot internationaal event.",
    heroTitle: "Foto en video voor festivals",
    heroSubtitle:
      "Podium, publiek en de momenten ertussen. Voor festivals, stadsevenementen, gala's en grote internationale events.",
    heroImage: "/gallery/festivals/Koningsdag-Hof---Second-Shot-Media-20250425-3.jpg",
    heroImageAlt: "Overzicht van een vol plein tijdens Koningsdag op het Hof in Amersfoort",
    introTitle: "De energie van een festival houdt u alleen vast als de beelden snel online staan.",
    introParagraphs: [
      "Daarom ontvangt u na de eerste festivaldag al een selectie van de sterkste beelden. Zo kunt u posten terwijl bezoekers nog napraten, en de voorverkoop voor de volgende editie starten met beelden van deze.",
      "Wij werkten op events tot 50.000 bezoekers, van Koningsdag en Bevrijdingsdag in Amersfoort tot grote internationale meerdaagse evenementen zoals Spejdernes Lejr in Denemarken en de World Scout Jamboree in Zuid-Korea. Bij meerdere podia werken onze fotografen met vaste stijlafspraken, zodat het geheel als één verhaal oogt.",
      "Ook gala's en avondevenementen leggen wij vast: van de rode loper en de ontvangst tot de volle dansvloer. Ook in donkere zalen leveren wij scherpe, sfeervolle beelden.",
    ],
    deliverables: [
      "Eerste selectie na de eerste festivaldag",
      "Volledig album binnen 24 uur na de laatste dag",
      "Podium, publiek en sfeer, ook bij weinig licht",
      "Aftermovie en korte reels voor Instagram en TikTok",
      "Aparte mappen voor artiesten en sponsors",
      "FPV-drone over terrein en podia, waar regels en locatie het toestaan",
    ],
    faqs: [
      {
        question: "Doen jullie ook meerdaagse festivals?",
        answer:
          "Ja. Na de eerste dag ontvangt u een eerste selectie, en binnen 24 uur na de laatste dag het volledige album.",
      },
      {
        question: "Kunnen artiesten hun eigen foto's krijgen?",
        answer:
          "Ja. Op verzoek leveren wij aparte mappen per artiest of per sponsor, zodat iedereen zijn eigen beelden snel kan delen.",
      },
      {
        question: "Kunnen jullie FPV-dronebeelden maken?",
        answer:
          "Ja. FPV-dronebeelden geven een aftermovie een vlucht die met een gewone camera niet lukt. Wij bespreken vooraf wat op uw locatie en volgens de regels mogelijk is.",
      },
      {
        question: "Hoe groot zijn de events waar jullie werken?",
        answer:
          "Van stadsfeesten en gala's tot internationale events met tienduizenden bezoekers. Ivan werkte onder andere op de World Scout Jamboree in Zuid-Korea.",
      },
    ],
  },
  {
    slug: "pretparken",
    related: [
      { label: "Speelhallen, experience centers en andere indoor leisure", href: "/indoor-leisure-fotograaf-videograaf/" },
      { label: "FPV-dronevideo", href: "/fpv-drone/" },
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
      { label: "Eventfotograaf in Vlaardingen", href: "/evenementen-fotograaf-videograaf-vlaardingen/" },
    ],
    href: "/pretparken/",
    title: "Pretparken en dagjes uit",
    navLabel: "Pretparken",
    seoTitle: "Fotograaf en videograaf voor pretparken en attracties",
    seoDescription:
      "Fotograaf en videograaf voor pretparken, dagattracties en seizoensevents. Reels, campagnebeelden en FPV-drone, onder andere voor Hellendoorn en Drievliet.",
    summary: "Social content, campagnebeelden en FPV-dronevluchten voor parken, attracties en seizoensevents.",
    heroTitle: "Fotograaf en videograaf voor pretparken",
    heroSubtitle:
      "Reels, campagnebeelden en FPV-dronevluchten voor pretparken, dagattracties en seizoensevents zoals Halloween en winter.",
    heroImage: "/gallery/pretparken/De-Vaste-Clique-IB-88.jpg",
    heroImageAlt: "Verlichte kermisattractie met bezoekers in de avond",
    introTitle: "Een park dat het hele jaar zichtbaar is, verkoopt het hele jaar kaartjes.",
    introParagraphs: [
      "Wij helpen pretparken en dagattracties om structureel zichtbaar te zijn op TikTok en Instagram, met een vaste stroom reels die past bij uw park en uw bezoekers. Daarnaast maken wij campagnebeelden en content rond openingen en seizoensevents.",
      "Wij werkten onder andere voor Avonturenpark Hellendoorn, Familiepark Drievliet, Halloween Vlaardingen, Halloween Rosmalen en Theme Park Science.",
    ],
    sections: [
      {
        title: "Wat wij voor parken maakten",
        items: [
          {
            title: "Avonturenpark Hellendoorn",
            text: "Social content over het Halloween-evenement, de attracties, de horeca en de mascottes. Bijvoorbeeld de top 3 spannendste attracties en een sketch met de mascottes. Ook maakten wij FPV-dronebeelden van de vuurwerkshow.",
          },
          {
            title: "Familiepark Drievliet",
            text: "Het hele seizoen maakten wij social content voor het park. Bijvoorbeeld reels rond de opening van de StoomCycloon en een onride in de Formule X.",
          },
          {
            title: "Halloween Vlaardingen en Rosmalen",
            text: "Aftermovies en promotievideo's van spookhuizen, acteurs en publiek, vooral in het donker.",
          },
          {
            title: "Theme Park Science",
            text: "Video's over onder andere de Efteling, de opbouw van een kermisattractie en de opening van het overdekte pretpark Bommelwereld.",
          },
        ],
      },
      {
        title: "Bereik van onze social video's",
        paragraphs: [
          "De korte social video's die wij in 2026 maakten, haalden samen gemiddeld 1,13 miljoen weergaven per maand. 19 video's kwamen boven de 100.000 weergaven en de best presterende video haalde er 911.000.",
        ],
      },
    ],
    deliverables: [
      "Reels en shortform video voor TikTok, Instagram en YouTube Shorts",
      "Op één opnamedag nemen wij efficiënt verschillende video's op",
      "Plaatsing op uw kanalen, in overleg met uw marketingteam",
      "Campagne- en sfeerfotografie van park en attracties",
      "Content rond openingen van nieuwe attracties en seizoensevents",
      "FPV-dronevluchten door en over attracties",
    ],
    process: {
      title: "Zo werkt structurele content",
      steps: [
        {
          when: "Vooraf",
          title: "Contentplan",
          text: "Thema's, formats en seizoenen voor de komende periode, afgestemd met uw marketingteam.",
        },
        {
          when: "In het park",
          title: "Opnamedag",
          text: "Op één dag nemen wij efficiënt verschillende video's op, genoeg voor een hele periode.",
        },
        {
          when: "Na de opnamedag",
          title: "Montage",
          text: "Reels op maat voor TikTok, Instagram en YouTube Shorts, met ondertiteling.",
        },
        {
          when: "Doorlopend",
          title: "Plaatsing",
          text: "Wij plaatsen de video's op uw kanalen, zodat uw park zichtbaar blijft.",
        },
      ],
    },
    showReels: true,
    logos: [
      { src: "/logos/hellendoorn.png", alt: "Avonturenpark Hellendoorn" },
      { src: "/logos/drievliet.png", alt: "Familiepark Drievliet" },
      { src: "/logos/vlaardingen.webp", alt: "Halloween Vlaardingen", dark: true },
      { src: "/logos/tps.jpeg", alt: "Theme Park Science" },
    ],
    faqs: [
      {
        question: "Hoe werkt structurele social content?",
        answer:
          "Wij plannen een opnamedag in uw park en nemen daarop efficiënt verschillende video's op. Die monteren wij en plaatsen wij verspreid over de periode op uw kanalen.",
      },
      {
        question: "Kunnen jullie ook eenmalig iets maken?",
        answer:
          "Ja. Bijvoorbeeld voor de opening van een nieuwe attractie, een seizoensevent of een campagne. U ontvangt dan een voorstel op maat.",
      },
      {
        question: "Werken jullie ook voor speelhallen en experience centers?",
        answer:
          "Ja. Voor indoor locaties zoals speelhallen, trampolineparken, experience centers en musea hebben wij een aparte pagina, omdat licht, ruimte en privacy daar om een andere aanpak vragen.",
      },
      {
        question: "Leveren jullie ook foto's?",
        answer: "Ja. Wij maken campagne- en sfeerfoto's van uw park en attracties, ook op drukke dagen en in de avond.",
      },
      {
        question: "Kunnen jullie FPV-dronevluchten maken door attracties?",
        answer:
          "Ja. Met FPV vliegen wij in één vloeiende shot door of over een attractie. Wij bespreken vooraf wat op uw locatie en volgens de regels mogelijk is.",
      },
    ],
  },
];

const englishBranches = branches.map((branch) => toEnglish(branch, branchTexts));

export function getBranches(locale: Locale): BranchConfig[] {
  return locale === "en" ? englishBranches : branches;
}

export function getBranchBySlug(slug: string, locale: Locale): BranchConfig | undefined {
  return getBranches(locale).find((b) => b.slug === slug);
}
