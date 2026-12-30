import type { CityText } from "@/lib/cities-content";

// English texts for the city pages in src/lib/cities-content.ts, keyed by the Dutch slug.
// Links use the Dutch path; the site turns them into the English address.
export const cityTexts: Record<string, CityText> = {
  utrecht: {
    highlight: "Our home base. Trade shows at Jaarbeurs, conferences and company parties in the city.",
    localProof:
      "From Utrecht we work for trade shows at Jaarbeurs, and conferences and company parties in the city. Always close by, even for an early build-up.",
    venues: ["Jaarbeurs", "Munthuys", "TivoliVredenburg", "the Beatrix Theater"],
    heroTitle: "Event photographer in Utrecht",
    heroSubtitle:
      "Photography of trade shows, conferences, company parties and festivals in Utrecht. The first photos the same day, the full album within 24 hours.",
    seoTitle: "Event photographer in Utrecht for trade shows and conferences",
    seoDescription:
      "Event photographer in Utrecht for trade shows, conferences and company parties, such as WoTS at Jaarbeurs. First photos the same day, album within 24 hours.",
    workIntro:
      "In 2026 we covered the WoTS trade show at Jaarbeurs in photo and video. A selection from the show floor, and the aftermovie.",
    sections: [
      {
        title: "Second Shot Media at a glance",
        items: [
          {
            title: "Experience",
            text: "7 years in business, with more than 220 events covered, with up to 50,000 visitors.",
          },
          {
            title: "Work in Utrecht",
            text: "The WoTS 2026 trade show at Jaarbeurs and Nico Campus 2026 at Munthuys, where we are listed as a partner.",
          },
          {
            title: "Delivery",
            text: "First selection of photos the same day, the full edited album within 24 hours.",
          },
          {
            title: "Point of contact",
            text: "Founder Ivan Balkenende, with a regular pool of photographers, videographers and editors for larger events.",
          },
        ],
      },
      {
        title: "Your event photographer in Utrecht",
        paragraphs: [
          "Utrecht is our home base. From the city we reach your venue quickly, even when build-up starts early. We photograph trade shows, conferences, seminars, networking events, anniversaries and company parties, discreetly and without flash where possible.",
          "You receive a first selection the same day and the full album within 24 hours. When several rooms or halls run at the same time, we assign a photographer to each one, with a single point of contact for you.",
        ],
      },
      {
        title: "Video as well?",
        paragraphs: [
          "Alongside the photos we make aftermovies, recaps, interviews and vertical reels. If you want to show your venue or event in one smooth shot, we fly an FPV drone, where the rules and the location allow it.",
          "You can book photo and video separately or together. For a combination, photographer and videographer work from the same run sheet, so they do not get in each other's way.",
        ],
      },
      {
        title: "In the region too",
        paragraphs: [
          "We work throughout the province of Utrecht, from Amersfoort and Zeist to Nieuwegein, Houten and Woerden. In Amersfoort we covered King's Day, Liberation Day and Dias Latinos at the Hof, among others. We also work for play centres, experience centres, museums and other days out in the region.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you do both photography and video?",
        answer:
          "Yes. Second Shot Media does both. For events that need photo and video at the same time, we bring a separate photographer and videographer.",
      },
      {
        question: "Do you work at Jaarbeurs Utrecht?",
        answer:
          "Yes. In 2026 we covered the WoTS trade show there, with photos, an aftermovie and a welcome video for visitors.",
      },
    ],
    related: [
      { label: "Photographer in Utrecht for corporate events", href: "/fotograaf-utrecht/" },
      { label: "Videographer in Utrecht for corporate events", href: "/videograaf-utrecht/" },
      { label: "WoTS 2026 trade show at Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "Play centres, experience centres and indoor leisure", href: "/indoor-leisure-fotograaf-videograaf/" },
      { label: "Trade show and conference photographer", href: "/beurs-en-congresfotograaf/" },
      { label: "Corporate events and company parties", href: "/zakelijke-evenementen/" },
      { label: "Event aftermovies", href: "/aftermovie-laten-maken/" },
    ],
  },
  amsterdam: {
    highlight: "Conferences, company parties and festivals, including during ADE.",
    localProof: "Our work in Amsterdam includes video during ADE (Amsterdam Dance Event).",
    venues: ["RAI Amsterdam", "Beurs van Berlage", "the Ziggo Dome"],
    workIntro: "A promo video for a DJ, filmed during Amsterdam Dance Event.",
    related: [
      { label: "Trade show and conference photographer", href: "/beurs-en-congresfotograaf/" },
      { label: "Photo and video for festivals", href: "/festivals/" },
    ],
  },
  rotterdam: {
    highlight: "Conferences, trade shows and company parties in Rotterdam and the region.",
    localProof: "For events in Rotterdam we are quickly on site from Utrecht, for early starts too.",
    venues: ["Rotterdam Ahoy", "De Doelen", "the SS Rotterdam"],
  },
  "den-haag": {
    highlight: "Conferences, congresses and company parties in The Hague.",
    localProof: "For conferences and congresses in The Hague we deliver speaker photos and recap videos.",
    venues: ["the World Forum", "the Kurhaus"],
  },
  amersfoort: {
    highlight: "Festivals, public events and company parties in and around Amersfoort.",
    localProof: "Fifteen minutes from our base in Utrecht.",
    venues: ["De Flint", "the Prodentfabriek"],
    seoDescription:
      "Event photographer and videographer in Amersfoort. We covered King's Day, Liberation Day and Dias Latinos at the Hof, among others. Album within 24 hours.",
    workIntro: "King's Day, Liberation Day and Dias Latinos at the Hof, right in the centre of Amersfoort.",
    faqs: [
      {
        question: "Which events have you covered in Amersfoort?",
        answer: "King's Day, Liberation Day and Dias Latinos at the Hof, among others.",
      },
    ],
    related: [
      { label: "Photo and video for festivals", href: "/festivals/" },
      { label: "Event aftermovies", href: "/aftermovie-laten-maken/" },
    ],
  },
  vlaardingen: {
    highlight: "Public events and Halloween Vlaardingen, in the Rotterdam region.",
    localProof: "We have worked for events in Vlaardingen for years, such as Halloween Vlaardingen.",
    seoDescription:
      "Event photographer and videographer in Vlaardingen, for Halloween Vlaardingen among others. Photo, aftermovies and FPV drone for your event.",
    workIntro: "The aftermovies we made of Halloween Vlaardingen.",
    related: [
      { label: "Event aftermovies", href: "/aftermovie-laten-maken/" },
      { label: "Content for theme parks and seasonal events", href: "/pretparken/" },
    ],
  },
  nijmegen: {
    highlight: "Conferences, company parties and festivals in Nijmegen and Gelderland.",
    venues: ["De Vereeniging", "the Goffertpark"],
  },
  arnhem: {
    highlight: "Festivals, company parties and conferences in Arnhem and Gelderland.",
    venues: ["GelreDome", "Musis"],
  },
  haarlem: {
    highlight: "Company parties and business events in Haarlem and North Holland.",
    venues: ["the Philharmonie Haarlem"],
  },
  leiden: {
    highlight: "Conferences, academic congresses and company parties in Leiden.",
    venues: ["the Stadsgehoorzaal"],
  },
  almere: {
    highlight: "Trade shows, company parties and public events in Almere and Flevoland.",
  },
  ede: {
    highlight: "Conferences and company parties in Ede and the Veluwe region.",
  },
  apeldoorn: {
    highlight: "Company parties and conferences in Apeldoorn and the east of the Netherlands.",
    venues: ["Orpheus"],
  },
  zwolle: {
    highlight: "Festivals, trade shows and company parties in Zwolle and Overijssel.",
    venues: ["the IJsselhallen"],
  },
  hilversum: {
    highlight: "Company parties and media events in Hilversum and the Gooi region.",
    venues: ["the Media Park"],
  },
};
