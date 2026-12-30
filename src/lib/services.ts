import { toEnglish, type BranchConfig } from "@/lib/branches";
import { serviceTexts } from "@/lib/en/services";
import type { Locale } from "@/lib/i18n";
import { TEAM_PHOTO } from "@/lib/site";

// Pages for one specific service people search for. They use the same template as the event types
// in branches.ts, but pick their own photos and videos and do not appear in the main menu.
// The English texts are in src/lib/en/services.ts: change both when you change a text here.
export type ServicePageConfig = BranchConfig & {
  /** Photos as "folder/file.jpg" under public/gallery/. */
  photos: string[];
  /** Video ids from content/portfolio.json, in display order. */
  videoIds: string[];
  /** Share image under public/. */
  ogImage: string;
};

const servicePages: ServicePageConfig[] = [
  {
    slug: "beurs-en-congresfotograaf",
    href: "/beurs-en-congresfotograaf/",
    ogImage: "/og/zakelijke-evenementen.jpg",
    title: "Beurs- en congresfotografie",
    navLabel: "Beurs en congres",
    seoTitle: "Beursfotograaf in de Jaarbeurs Utrecht en heel Nederland",
    seoDescription:
      "Beursfotograaf en congresfotograaf uit Utrecht, onder andere voor vakbeurs WoTS in de Jaarbeurs. Eerste selectie dezelfde dag, volledig album binnen 24 uur.",
    summary: "Beursvloer, stands, sprekers en netwerkmomenten in foto en video.",
    heroTitle: "Beursfotograaf en congresfotograaf",
    heroSubtitle:
      "In de Jaarbeurs Utrecht en op beurslocaties door heel Nederland. Beursvloer, stands en sprekers, met de eerste beelden nog dezelfde dag.",
    heroImage: "/gallery/zakelijk/WoTS-2026-Laboratory---Second-Shot-Media---36.jpg",
    heroImageAlt: "Bezoekers bij een stand op vakbeurs WoTS 2026 in de Jaarbeurs Utrecht",
    introTitle: "Laat zien hoe vol het was, en waar het over ging.",
    introParagraphs: [
      "Een beurs of congres verkoopt u een jaar vooruit. Exposanten willen zien dat er bezoekers waren, sprekers willen een goede foto en sponsors willen hun naam in beeld. Daarom fotograferen wij niet alleen overzichten, maar ook de gesprekken op de stand, de zaal tijdens een presentatie en de momenten tussen het programma door.",
      "In 2026 legden wij vakbeurs WoTS vast in de Jaarbeurs in Utrecht, met de werelden Industry, Electronics en Laboratory. Naast de foto's maakten wij een aftermovie, een uitgebreide aftermovie en een welkomstvideo voor bezoekers. Het resultaat ziet u hieronder.",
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
    sections: [
      {
        title: "Fotograaf voor uw beurs in de Jaarbeurs Utrecht",
        paragraphs: [
          "Second Shot Media is gevestigd in Utrecht. In september 2026 fotografeerden en filmden wij in de Jaarbeurs vakbeurs WoTS: vier dagen, met drie werelden onder één dak. Wij legden de beursvloer, stands, demonstraties en sprekers per wereld vast, zodat elke wereld eigen beelden heeft.",
        ],
        items: [
          {
            title: "Voor organisatoren",
            text: "De hele beurs in beeld, van opbouw en opening tot sprekers en netwerkborrel. Met meerdere fotografen als hallen tegelijk lopen.",
          },
          {
            title: "Voor exposanten",
            text: "Uw stand met bezoekers, demonstraties en gesprekken, plus teamfoto's en korte video's voor LinkedIn.",
          },
        ],
      },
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
      { label: "Vakbeurs WoTS 2026 in de Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "Zakelijke events en bedrijfsfeesten", href: "/zakelijke-evenementen/" },
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
      { label: "Eventfotograaf in Utrecht", href: "/evenementen-fotograaf-videograaf-utrecht/" },
    ],
  },
  {
    slug: "aftermovie-laten-maken",
    href: "/aftermovie-laten-maken/",
    ogImage: "/og/festivals.jpg",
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
  {
    slug: "fotograaf-utrecht",
    href: "/fotograaf-utrecht/",
    ogImage: "/og/zakelijke-evenementen.jpg",
    title: "Fotograaf in Utrecht",
    navLabel: "Fotograaf Utrecht",
    seoTitle: "Fotograaf in Utrecht voor zakelijke evenementen",
    seoDescription:
      "Fotograaf in Utrecht voor congressen, netwerkborrels, beurzen en bedrijfsfeesten. Eerste selectie dezelfde dag, volledig bewerkt album binnen 24 uur.",
    summary: "Fotografie van congressen, netwerkborrels, beurzen en bedrijfsfeesten in Utrecht.",
    heroTitle: "Fotograaf in Utrecht voor zakelijke evenementen",
    heroSubtitle:
      "Congressen, netwerkborrels, beurzen en bedrijfsfeesten. De eerste foto's nog dezelfde dag, het volledige album binnen 24 uur.",
    heroImage: "/gallery/zakelijk/Nico-Campus-2026---Second-Shot-Media-157.jpg",
    heroImageAlt: "Gasten in gesprek tijdens een netwerkborrel in Utrecht",
    heroPortrait: true,
    introTitle: "Foto's waarop mensen zichzelf graag terugzien.",
    introParagraphs: [
      "Second Shot Media fotografeert zakelijke evenementen in Utrecht. Wij letten op de gesprekken, de lach na een goede vraag en de zaal die luistert, en net zo goed op de sprekers, partners en details die u nodig heeft voor uw verslag.",
      "Wij kennen de stad en haar locaties. In de Jaarbeurs fotografeerden wij in 2026 vakbeurs WoTS, in Munthuys onder andere Nico Campus. Munthuys, het evenementengebouw in het Muntgebouw, vermeldt ons als partner voor fotografie en video.",
      "Oprichter Ivan Balkenende bespreekt het programma met u en staat vaak zelf achter de camera. Lopen er zalen tegelijk, dan komt er een tweede fotograaf mee die in dezelfde stijl werkt.",
    ],
    deliverables: [
      "Sprekers, publiek en vragenrondes",
      "Netwerkmomenten en spontane gesprekken",
      "Zaal, aankleding, catering en details",
      "Groepsfoto's en portretten tijdens het evenement",
      "Eerste selectie dezelfde dag, voor LinkedIn en pers",
      "Volledig bewerkt album binnen 24 uur, in hoge resolutie en webformaat",
    ],
    sections: [
      {
        title: "Waarvoor bedrijven ons in Utrecht inschakelen",
        items: [
          {
            title: "Congres of seminar",
            text: "Sprekers scherp in beeld, ook in een donkere zaal en zonder flits waar dat kan. Plus het publiek, de workshops en de pauzes.",
          },
          {
            title: "Netwerkborrel of relatie-evenement",
            text: "Ongedwongen beelden van uw gasten, zonder dat iemand hoeft te poseren.",
          },
          {
            title: "Beurs in de Jaarbeurs",
            text: "De beursvloer, stands en demonstraties. Voor de organisatie of voor één exposant.",
          },
          {
            title: "Bedrijfsfeest of jubileum",
            text: "Van ontvangst en speech tot de volle dansvloer, sfeervol en herkenbaar.",
          },
        ],
      },
    ],
    photos: [
      "zakelijk/Nico-Campus-2026---Second-Shot-Media-158.jpg",
      "zakelijk/WoTS-2026-Electronics---Second-Shot-Media---31.jpg",
      "zakelijk/Nico-Campus-2026---Second-Shot-Media-102.jpg",
      "zakelijk/WoTS-2026-Algemeen---Second-Shot-Media---2.jpg",
      "zakelijk/Nico-Campus-2026---Second-Shot-Media-175.jpg",
      "zakelijk/WoTS-2026-Laboratory---Second-Shot-Media---36.jpg",
      "zakelijk/Nico-Campus-2026---Second-Shot-Media-97.jpg",
      "zakelijk/WoTS-2026-Laboratory---Second-Shot-Media---83.jpg",
      "zakelijk/Nico-Campus-2026---Second-Shot-Media-162.jpg",
    ],
    videoIds: [],
    faqs: [
      {
        question: "Wat kost een fotograaf voor een evenement in Utrecht?",
        answer:
          "Dat hangt af van het aantal uren, het aantal fotografen en wat u met de foto's wilt doen. Stuur ons datum, locatie en programma, dan ontvangt u een offerte op maat.",
      },
      {
        question: "Hoe snel ontvangen wij de foto's?",
        answer:
          "Een eerste selectie ontvangt u nog dezelfde dag. Het volledige bewerkte album volgt binnen 24 uur via een link die u kunt delen.",
      },
      {
        question: "Op welke locaties in Utrecht fotografeerden jullie?",
        answer:
          "Onder andere in de Jaarbeurs, tijdens vakbeurs WoTS 2026, en in Munthuys, tijdens Nico Campus 2026. Een andere locatie bekijken wij vooraf, zodat wij weten hoe het licht en de ruimte zijn.",
      },
      {
        question: "Werken jullie met flits?",
        answer:
          "Zo min mogelijk. Tijdens presentaties fotograferen wij zonder flits waar dat kan, zodat sprekers en publiek niet worden afgeleid.",
      },
      {
        question: "Kunnen jullie ook filmen?",
        answer:
          "Ja. Voor een aftermovie, recap of interviews komt er een aparte videograaf mee. Fotograaf en videograaf volgen hetzelfde draaiboek.",
      },
    ],
    related: [
      { label: "Eventfotograaf in Utrecht", href: "/evenementen-fotograaf-videograaf-utrecht/" },
      { label: "Videograaf in Utrecht", href: "/videograaf-utrecht/" },
      { label: "Beursfotograaf en congresfotograaf", href: "/beurs-en-congresfotograaf/" },
      { label: "Vakbeurs WoTS 2026 in de Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "Fotograaf inhuren: waar let u op?", href: "/fotograaf-videograaf-inhuren/" },
    ],
  },
  {
    slug: "videograaf-utrecht",
    href: "/videograaf-utrecht/",
    ogImage: "/og/zakelijke-evenementen.jpg",
    title: "Videograaf in Utrecht",
    navLabel: "Videograaf Utrecht",
    seoTitle: "Videograaf in Utrecht voor zakelijke evenementen",
    seoDescription:
      "Videograaf in Utrecht voor beurzen, congressen en bedrijfsfeesten. Aftermovie, recap, interviews en verticale video, zoals voor vakbeurs WoTS in de Jaarbeurs.",
    summary: "Aftermovies, recaps en interviews van zakelijke evenementen in Utrecht en de rest van Nederland.",
    heroTitle: "Videograaf in Utrecht voor zakelijke evenementen",
    heroSubtitle:
      "Aftermovies, recaps, interviews en verticale video van uw beurs, congres of bedrijfsfeest. Gevestigd in Utrecht, met één vast aanspreekpunt.",
    heroImage: TEAM_PHOTO,
    heroImageAlt: "Team van Second Shot Media met camera's en microfoon tijdens vakbeurs WoTS 2026 in de Jaarbeurs Utrecht",
    heroPortrait: true,
    introTitle: "Eén evenement, video voor maanden.",
    introParagraphs: [
      "Second Shot Media is videograaf in Utrecht voor zakelijke evenementen. Wij filmen beurzen, congressen, netwerkbijeenkomsten, jubilea en bedrijfsfeesten. Vooraf bespreken wij waar u de video voor gebruikt: terugblikken, deelnemers werven voor de volgende editie, interne communicatie of LinkedIn.",
      "In de Jaarbeurs maakten wij in 2026 drie video's voor vakbeurs WoTS: een welkomstvideo voor bezoekers, een korte aftermovie en een uitgebreide aftermovie. Ook maakten wij de recap van Nico Campus en de video van het jubileumfeest van DakAccent. U bekijkt ze hieronder.",
      "Oprichter Ivan Balkenende is van aanvraag tot levering uw aanspreekpunt en staat vaak zelf achter de camera. Bij meerdere zalen of een vol programma komt er een team mee dat met hetzelfde draaiboek werkt.",
    ],
    deliverables: [
      "Aftermovie of recap voor website en presentaties (16:9)",
      "Verticale video voor LinkedIn, Instagram en TikTok (9:16)",
      "Interviews met sprekers, bezoekers en exposanten",
      "Highlights van presentaties en panelgesprekken",
      "Gelicenseerde muziek en één revisieronde",
      "FPV-dronebeelden als aanvulling",
    ],
    sections: [
      {
        title: "Welke video past bij uw evenement",
        items: [
          {
            title: "Beurs of vakevent",
            text: "Een korte aftermovie voor een snelle indruk en een langere voor exposanten en partners. Vooraf eventueel een welkomstvideo voor bezoekers.",
          },
          {
            title: "Congres of seminar",
            text: "Een recap met de kern van het programma, plus losse fragmenten van sprekers die u weken later nog kunt delen.",
          },
          {
            title: "Bedrijfsfeest of jubileum",
            text: "Een sfeervolle video met speeches, ontmoetingen en de dansvloer, voor collega's en intranet.",
          },
          {
            title: "Opening of locatie",
            text: "Een FPV-vlucht in één shot door uw pand of over het terrein, als de regels en de plek dat toelaten.",
          },
        ],
      },
    ],
    photos: [],
    videoIds: ["4VctvA3SmZA", "vxyrHKqrdY4", "aNZTnpKJAdg", "9MI7c_85K7A", "K5gq4xvPur8", "KuTGphB3CDw"],
    process: {
      title: "Van aanvraag tot video",
      steps: [
        {
          when: "Vooraf",
          title: "Doel en draaiboek",
          text: "U vertelt wat u met de video wilt. Wij maken een voorstel en leggen vast welke momenten erin moeten.",
        },
        {
          when: "Op de dag",
          title: "Filmen",
          text: "Wij werken compact, zodat uw programma gewoon doorgaat en gasten weinig van ons merken.",
        },
        {
          when: "Na het evenement",
          title: "Montage",
          text: "Een heldere opbouw, muziek die past en beeld in de stijl van uw organisatie.",
        },
        {
          when: "In overleg",
          title: "Revisie en levering",
          text: "U geeft feedback op de eerste versie en ontvangt de video in alle afgesproken formaten.",
        },
      ],
    },
    faqs: [
      {
        question: "Wat kost een videograaf in Utrecht?",
        answer:
          "Dat hangt af van het aantal uren op locatie, het aantal videografen, de versies die u nodig heeft en extra's zoals een FPV-drone. U ontvangt vooraf een offerte op maat, zodat u weet waar u aan toe bent.",
      },
      {
        question: "Filmen jullie in de Jaarbeurs Utrecht?",
        answer:
          "Ja. In 2026 filmden wij er vakbeurs WoTS, die vier dagen duurde. Dat leverde een welkomstvideo, een aftermovie en een uitgebreide aftermovie op.",
      },
      {
        question: "Kunnen jullie ook foto's maken?",
        answer:
          "Ja. Foto en video boekt u los of samen. Bij een combinatie komen er een aparte fotograaf en videograaf die hetzelfde draaiboek volgen. Van de foto's ontvangt u dezelfde dag een eerste selectie en binnen 24 uur het volledige album.",
      },
      {
        question: "Wanneer is de video klaar?",
        answer:
          "De oplevertermijn spreken wij per project met u af. Heeft u een vaste deadline, geef die dan bij de aanvraag door.",
      },
      {
        question: "Werken jullie ook buiten Utrecht?",
        answer: "Ja. Wij zijn gevestigd in Utrecht en filmen door heel Nederland, en op aanvraag in het buitenland.",
      },
    ],
    related: [
      { label: "Vakbeurs WoTS 2026 in de Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "Aftermovie laten maken", href: "/aftermovie-laten-maken/" },
      { label: "Eventfotograaf in Utrecht", href: "/evenementen-fotograaf-videograaf-utrecht/" },
      { label: "FPV-dronevideo", href: "/fpv-drone/" },
    ],
  },
  {
    slug: "indoor-leisure-fotograaf-videograaf",
    href: "/indoor-leisure-fotograaf-videograaf/",
    ogImage: "/og/pretparken.jpg",
    title: "Speelhallen, experience centers en indoor leisure",
    navLabel: "Indoor leisure",
    seoTitle: "Fotograaf en videograaf voor speelhallen en experience centers",
    seoDescription:
      "Fotograaf en videograaf voor indoor speelhallen, trampolineparken, experience centers, musea en andere leisure. Foto, reels en FPV-drone in één opnamedag.",
    summary: "Foto, reels en FPV-drone voor speelhallen, trampolineparken, experience centers en musea.",
    heroTitle: "Fotograaf en videograaf voor speelhallen en experience centers",
    heroSubtitle:
      "Ook voor trampolineparken, overdekte pretparken, musea en andere indoor uitjes. Beelden die laten voelen hoe het is om er te zijn.",
    heroImage: "/gallery/pretparken/De-Vaste-Clique-IB-50.jpg",
    heroImageAlt: "Bezoeker kruipt lachend door de draaiende ton van een funhouse",
    introTitle: "Niemand boekt een lege ruimte. Laat het plezier zien.",
    introParagraphs: [
      "Ouders, vriendengroepen en bedrijven beslissen op basis van uw foto's en video's of zij bij u komen. Een foto van een lege hal vertelt hoe groot het is, maar niet hoe leuk het is. Daarom fotograferen en filmen wij de activiteit zelf: mensen die klimmen, springen, racen, puzzelen en lachen.",
      "Binnen filmen is een vak apart. Het licht is vaak gekleurd, donker of gemengd, ruimtes zijn krap en alles beweegt. Wij kennen dat van attracties, spookhuizen, beurshallen en donkere zalen, en stemmen camera, licht en route daarop af.",
    ],
    deliverables: [
      "Foto's van activiteiten, sfeer, horeca en feestjes",
      "Hoofdvideo voor uw website en advertenties",
      "Verticale reels voor TikTok, Instagram en YouTube Shorts",
      "FPV-dronevlucht in één shot door uw locatie",
      "Point-of-view beelden vanuit de deelnemer",
      "Beelden voor kinderfeestjes, groepen en bedrijfsuitjes",
    ],
    sections: [
      {
        title: "Onze ervaring met indoor attracties en leisure",
        items: [
          {
            title: "Bommelwereld, overdekt pretpark in Groenlo",
            text: "Voor Theme Park Science werkten wij mee aan de video over de opening van dit indoor pretpark. De video staat hieronder.",
          },
          {
            title: "De Windjager, indoor attractie in Madurodam",
            text: "Ook aan de video over deze overdekte darkride werkten wij mee voor Theme Park Science.",
          },
          {
            title: "Spookhuizen en Halloween",
            text: "Aftermovies van Halloween Vlaardingen en Halloween Rosmalen. Acteurs, effecten en publiek, vooral in het donker.",
          },
          {
            title: "Familiepark Drievliet en Avonturenpark Hellendoorn",
            text: "Het hele seizoen social content voor Drievliet. Voor Hellendoorn social content over het Halloween-evenement, de attracties, de horeca en de mascottes.",
          },
        ],
      },
      {
        title: "Wat werkt per type locatie",
        items: [
          {
            title: "Indoor speelhallen en speelparadijzen",
            text: "Actie op ooghoogte van kinderen, overzicht voor ouders en aparte beelden van feestjes en horeca. Liefst met een vaste groep kinderen van wie de ouders vooraf toestemming gaven.",
          },
          {
            title: "Trampolineparken, klimhallen en karting",
            text: "Snelheid en hoogte. Korte shots, slow motion en point-of-view, met een FPV-vlucht die de hele hal in één keer laat zien.",
          },
          {
            title: "Experience centers, VR en gaming",
            text: "De reactie van de bezoeker is hier sterker dan het scherm. Wij combineren gezichten, handen en de beleving zelf, en houden rekening met flikkerende schermen en ledlicht.",
          },
          {
            title: "Musea, bezoekerscentra en exposities",
            text: "Rust, detail en ruimte. Wij werken zonder flits en stemmen vooraf af wat wel en niet in beeld mag.",
          },
          {
            title: "Escaperooms, bowling en andere groepsuitjes",
            text: "Laat de groep zien zonder de oplossing weg te geven. Goed bruikbaar voor het werven van bedrijfsuitjes en vriendengroepen.",
          },
          {
            title: "Vakantieparken en binnenzwembaden",
            text: "Van de faciliteiten tot het familiemoment, op rustige tijden zodat gasten geen last van ons hebben.",
          },
        ],
      },
      {
        title: "Tijdens openingstijd of juist ervoor",
        paragraphs: [
          "Een volle hal geeft energie, een rustige hal geeft controle. Vaak plannen wij de FPV-vlucht en de geregisseerde scènes voordat u opengaat, en de sfeerbeelden daarna. Zo heeft u aan één opnamedag genoeg voor een hele periode.",
          "Vooraf spreken wij af hoe u bezoekers informeert en wie herkenbaar in beeld mag. Voor kinderen werken wij met toestemming van de ouders. Wij denken met u mee over toestemmingsformulieren, borden bij de ingang en een groep vaste deelnemers.",
        ],
      },
    ],
    photos: [
      "pretparken/De-Vaste-Clique-IB-1.jpg",
      "zakelijk/WoTS-2026-Industry---Second-Shot-Media---125.jpg",
      "pretparken/Thorpe-Park---Second-Shot-Media-3.jpg",
      "zakelijk/WoTS-2026-Industry---Second-Shot-Media---75.jpg",
      "pretparken/De-Vaste-Clique-IB-88.jpg",
      "zakelijk/Nico-Campus-2026---Second-Shot-Media-102.jpg",
      "zakelijk/WoTS-2026-Industry---Second-Shot-Media---51.jpg",
      "festivals/Gala-USKO---Second-Shot-Media-69.jpg",
      "pretparken/EP-1.jpg",
      "pretparken/Efteling-Sneeuw---Second-Shot-Media-69.jpg",
      "pretparken/De-Vaste-Clique-IB-85.jpg",
      "pretparken/Efteling-Sneeuw---Second-Shot-Media-26.jpg",
    ],
    videoIds: ["2PJ1USshijg", "chbEGoFNL9w", "TpxAfFtekbw", "eTnETBeKO_A"],
    process: {
      title: "Zo verloopt een opnamedag",
      steps: [
        {
          when: "Vooraf",
          title: "Bezoek en shotlist",
          text: "Wij bekijken uw locatie, het licht en de looproute, en maken samen een lijst met beelden die u nodig heeft.",
        },
        {
          when: "Voor openingstijd",
          title: "FPV en regie",
          text: "Dronevlucht en geregisseerde scènes met deelnemers die vooraf toestemming gaven.",
        },
        {
          when: "Tijdens openingstijd",
          title: "Sfeer en activiteit",
          text: "Foto en video van de echte drukte, zonder bezoekers in de weg te lopen.",
        },
        {
          when: "Na de opnamedag",
          title: "Montage en levering",
          text: "Foto's bewerkt in één stijl, video liggend en verticaal, klaar voor website, advertenties en social media.",
        },
      ],
    },
    faqs: [
      {
        question: "Hebben jullie ervaring met indoor attracties?",
        answer:
          "Ja. Wij werkten mee aan video's over het overdekte pretpark Bommelwereld en de indoor attractie De Windjager in Madurodam, beide voor Theme Park Science. Ook filmden wij spookhuizen tijdens Halloween en maakten wij social content voor Drievliet en Hellendoorn.",
      },
      {
        question: "Kunnen jullie met een drone binnen vliegen?",
        answer:
          "Vaak wel. Met een FPV-drone vliegen wij in één vloeiend shot door hallen, gangen en langs attracties. Wij bekijken vooraf samen met u of het veilig kan en vliegen zonder publiek in de buurt.",
      },
      {
        question: "Hoe gaan jullie om met kinderen in beeld?",
        answer:
          "Kinderen brengen wij alleen herkenbaar in beeld met toestemming van hun ouders. Het makkelijkst is een vaste groep deelnemers die u vooraf uitnodigt. Wij helpen u met de voorbereiding.",
      },
      {
        question: "Moeten wij dicht voor een opnamedag?",
        answer:
          "Meestal niet. De dronevlucht en geregisseerde scènes plannen wij voor openingstijd, de rest nemen wij op terwijl u open bent.",
      },
      {
        question: "Kunnen jullie genoeg content voor een heel jaar opnemen?",
        answer:
          "Vaak lukt dat in een of twee opnamedagen, met seizoenen en acties vooraf ingepland. Wilt u vaker nieuwe video's, dan plannen wij vaste opnamedagen in.",
      },
      {
        question: "Wat kost een fotograaf of videograaf voor een speelhal of experience center?",
        answer:
          "Dat hangt af van het aantal opnamedagen, het aantal video's en of er een FPV-drone bij komt. U ontvangt vooraf een offerte op maat.",
      },
    ],
    related: [
      { label: "Fotograaf en videograaf voor pretparken", href: "/pretparken/" },
      { label: "FPV-dronevideo", href: "/fpv-drone/" },
      { label: "Fotograaf of videograaf inhuren: waar let u op", href: "/fotograaf-videograaf-inhuren/" },
    ],
  },
];

const englishServicePages = servicePages.map((page) => toEnglish(page, serviceTexts));

export function getServicePages(locale: Locale): ServicePageConfig[] {
  return locale === "en" ? englishServicePages : servicePages;
}

export function getServicePage(slug: string, locale: Locale): ServicePageConfig {
  const page = getServicePages(locale).find((p) => p.slug === slug);
  if (!page) throw new Error(`Onbekende dienstpagina: ${slug}`);
  return page;
}
