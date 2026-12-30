import type { ContentSection, FaqItem } from "@/lib/types";

// Practical guide for organisers: how to choose and brief an event photographer or videographer.
// Based on how Second Shot Media works. No prices here: every quote is made to measure.
// The English text is in src/lib/en/guide-content.ts: change both when you change a text here.
export const guide: { sections: ContentSection[]; checklist: string[]; faqs: FaqItem[] } = {
  sections: [
    {
      title: "Begin bij wat u met de beelden gaat doen",
      paragraphs: [
        "De beste vraag is niet hoeveel foto's u krijgt, maar waar ze voor zijn. Een persbericht vraagt om één sterk beeld op de dag zelf. Een campagne voor de volgende editie vraagt om volle zalen en enthousiaste gezichten. Een website heeft liggende beelden nodig, social media juist verticale.",
        "Schrijf vooraf drie doelen op en deel die met de fotograaf of videograaf. Dat stuurt de hele dag, van de shotlist tot de selectie achteraf.",
      ],
    },
    {
      title: "Foto, video of allebei",
      items: [
        {
          title: "Alleen foto",
          text: "Genoeg voor verslag, pers, LinkedIn en archief. Snel geleverd en overal te gebruiken.",
        },
        {
          title: "Alleen video",
          text: "Handig als u sfeer of een verhaal wilt overbrengen, bijvoorbeeld met een aftermovie of reels.",
        },
        {
          title: "Allebei",
          text: "Boek dan twee mensen. Wie tegelijk fotografeert en filmt, mist bij een belangrijk moment altijd een van de twee.",
        },
        {
          title: "FPV-drone erbij",
          text: "Sterk als opener of om een locatie in één shot te laten zien. Vraag altijd naar vliegbewijs en wat er op uw locatie mag.",
        },
      ],
    },
    {
      title: "Hoeveel mensen heeft u nodig",
      paragraphs: [
        "Tel niet het aantal gasten, maar het aantal dingen dat tegelijk gebeurt. Eén zaal met een doorlopend programma kan prima met één fotograaf. Lopen er drie zalen naast elkaar, of is er een beursvloer én een podiumprogramma, dan mist één persoon per definitie iets.",
        "Reken voor een beurs ook op looptijd tussen de hallen. En plan bij lange dagen een wissel of pauze in, want na tien uur wordt niemand scherper.",
      ],
    },
    {
      title: "Zeven vragen om vooraf te stellen",
      items: [
        {
          title: "Mag ik een complete reportage zien?",
          text: "Een portfolio toont de beste twintig foto's van een jaar. Een volledig album laat zien wat u werkelijk krijgt.",
        },
        {
          title: "Heeft u gewerkt in vergelijkbaar licht?",
          text: "Een donkere congreszaal, gekleurd podiumlicht en een speelhal vragen elk om andere ervaring.",
        },
        {
          title: "Wanneer krijg ik de eerste beelden?",
          text: "Wilt u dezelfde dag posten, leg dat dan vast. Vraag ook wanneer het hele album en de video volgen.",
        },
        {
          title: "Wie staat er op de dag zelf?",
          text: "Bij een bureau is dat niet altijd de persoon met wie u belt. Vraag wie uw aanspreekpunt op locatie is.",
        },
        {
          title: "Waar mag ik de beelden gebruiken?",
          text: "Laat vastleggen of ook sponsors, sprekers en exposanten de foto's mogen gebruiken, en of advertenties zijn toegestaan.",
        },
        {
          title: "Is de muziek onder de video gelicenseerd?",
          text: "Zonder licentie kan een platform uw video dempen of verwijderen, juist als hij goed loopt.",
        },
        {
          title: "Wat als u ziek wordt?",
          text: "Een serieuze partij heeft een netwerk dat het kan overnemen. Vraag hoe dat geregeld is.",
        },
      ],
    },
    {
      title: "Wat de prijs bepaalt",
      paragraphs: [
        "Vergelijk offertes niet alleen op uurtarief. De aanwezigheid op de dag is een deel van het werk, de nabewerking is het andere deel. Let op het aantal uren en mensen, de montage van video, het aantal versies en formaten, reiskosten, spoedlevering en het gebruiksrecht.",
        "Een lager uurtarief met losse kosten per bewerkte foto kan duurder uitvallen dan een hoger tarief waar alles in zit. Vraag daarom om één totaalbedrag voor wat u nodig heeft.",
      ],
    },
  ],
  checklist: [
    "Datum, locatie, adres en parkeer- of laadinstructies",
    "Programma met tijden, ook van opbouw en soundcheck",
    "Drie doelen: waar gebruikt u de beelden voor",
    "Lijst met momenten en personen die niet mogen ontbreken",
    "Namen van sprekers, sponsors en eregasten",
    "Contactpersoon op de dag, met telefoonnummer",
    "Huisstijl en een paar voorbeelden van beelden die u mooi vindt",
    "Afspraken over gasten die niet in beeld willen",
    "Gewenste formaten: liggend, verticaal, pers, web",
    "Deadline voor de eerste selectie, het album en de video",
  ],
  faqs: [
    {
      question: "Hoe ver vooruit moet ik een eventfotograaf boeken?",
      answer:
        "Zodra datum en locatie vaststaan. Voor grote events met meerdere fotografen is meer tijd nodig om een team samen te stellen en te briefen.",
    },
    {
      question: "Kan één persoon foto en video tegelijk doen?",
      answer:
        "Voor een klein event met weinig vaste momenten soms wel, maar u levert altijd iets in. Bij speeches, uitreikingen of optredens adviseren wij een aparte fotograaf en videograaf.",
    },
    {
      question: "Heb ik toestemming van gasten nodig?",
      answer:
        "Informeer gasten vooraf dat er foto's en video's worden gemaakt en waarvoor. Geef ze een makkelijke manier om aan te geven dat zij niet in beeld willen. Voor kinderen is toestemming van de ouders nodig. Raadpleeg bij twijfel een jurist of uw privacyfunctionaris.",
    },
    {
      question: "Is een lokale fotograaf uit Utrecht beter?",
      answer:
        "Het scheelt reistijd en de fotograaf kent vaak de locaties. Belangrijker is ervaring met uw type event. Wij zijn gevestigd in Utrecht en werken door heel Nederland.",
    },
  ],
};
