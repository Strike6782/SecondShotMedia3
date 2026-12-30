import type { BranchText } from "@/lib/branches";

// English texts for the pages in src/lib/branches.ts, keyed by slug. Links use the Dutch path;
// the site turns them into the English address.
export const branchTexts: Record<string, BranchText> = {
  "zakelijke-evenementen": {
    title: "Corporate events and company parties",
    navLabel: "Corporate",
    seoTitle: "Corporate event photographer and videographer",
    seoDescription:
      "Photo and video for trade shows, conferences, company parties and anniversaries in the Netherlands. First selection the same day, full album within 24 hours.",
    summary:
      "Trade shows, conferences, company parties and anniversaries. From the speakers by day to a packed dance floor at night.",
    heroTitle: "Photo and video for corporate events",
    heroSubtitle:
      "Trade shows, conferences, seminars, company parties, anniversaries and awards. Captured discreetly and without flash, with the first images the same day.",
    heroImageAlt: "Packed exhibition hall during the WoTS 2026 trade show in Jaarbeurs Utrecht",
    introTitle: "The event lasts a day. You use the images all year.",
    introParagraphs: [
      "In your event report, on LinkedIn, in the newsletter, on the intranet and when recruiting speakers, exhibitors, sponsors and new colleagues. That is why we capture more than the full room: we also cover the conversations, the stands, the speeches and the spontaneous moments on the dance floor.",
      "Beforehand we go through the programme and your brand guidelines with you and decide what matters in each part. When several rooms or halls run at the same time, we assign a photographer to each one, with a single point of contact for you. We also deliver sharp, atmospheric images in dark venues and during evening programmes. We work at Jaarbeurs in Utrecht and at event venues throughout the Netherlands.",
    ],
    deliverables: [
      "Speakers on stage and during Q&A sessions",
      "Stand visits and conversations on the show floor",
      "Networking, workshops and sponsors",
      "Speeches, award presentations and the full dance floor at company parties",
      "First selection the same day, full album within 24 hours",
      "Recap video, aftermovie, speaker highlights and interviews",
    ],
    faqs: [
      {
        question: "Will you disturb the presentations?",
        answer:
          "No. We work without flash, know the programme and agree on fixed positions in advance. Speakers and audience hardly notice us.",
      },
      {
        question: "Can you cover several rooms or halls at the same time?",
        answer:
          "Yes. We assign a photographer or videographer to each room or hall. Everyone works in the same style, you keep one point of contact and you receive everything in one album.",
      },
      {
        question: "Can exhibitors and sponsors use the photos too?",
        answer:
          "Yes, if you want them to. The proposal states who may use the images. On request we deliver a folder per stand or sponsor.",
      },
      {
        question: "What if colleagues do not want to be photographed?",
        answer:
          "We respect that. Anyone who does not want to be in the photos can tell the photographer. We remove photos afterwards on request.",
      },
      {
        question: "Do you take our brand guidelines into account?",
        answer:
          "Yes. Send us your brand guidelines in advance, with reference images if you have them. We match the colour grading and the selection to them.",
      },
      {
        question: "How far in advance should I book?",
        answer:
          "Get in touch as early as you can. That leaves enough time for a proper briefing and for putting the right team together.",
      },
    ],
    related: [
      { label: "Trade show and conference photographer", href: "/beurs-en-congresfotograaf/" },
      { label: "Videographer in Utrecht", href: "/videograaf-utrecht/" },
      { label: "Event aftermovies", href: "/aftermovie-laten-maken/" },
      { label: "WoTS 2026 trade show at Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "Photographer in Utrecht", href: "/fotograaf-utrecht/" },
    ],
  },

  "fpv-drone": {
    title: "FPV drone",
    navLabel: "FPV drone",
    seoTitle: "FPV drone video for events and venues",
    seoDescription:
      "FPV drone video of your event, theme park or venue in the Netherlands. Smooth one-shot flights, indoors and outdoors, by a pilot certified for A1, A2 and A3.",
    summary: "Smooth flights through your venue, over the grounds or through a ride, in a single shot.",
    heroTitle: "FPV drone video that sticks",
    heroSubtitle:
      "Smooth flights through an exhibition hall, over a festival site, alongside a fireworks show or straight through a ride. Shots you cannot get with a regular camera.",
    heroImageAlt: "Ivan with FPV goggles and drone",
    introTitle: "One flight shows what ten separate shots cannot.",
    introParagraphs: [
      "An FPV drone goes where a regular drone cannot: low over the crowd, through doors and halls and right past a ride. It takes the viewer through your venue or event in one continuous shot. Ideal as the opening of an aftermovie, as an eye-catcher on social media or as a stand-alone video for your website.",
      "Ivan holds the European drone certificates A1, A2 and A3 and keeps up with drone regulations. Beforehand we discuss what you want to show and what is possible under the rules and at your venue. Outdoors, flying also depends on the weather: we do not fly in strong wind, rain or fog. We fly at events, festivals, theme parks and business premises, as a stand-alone job or alongside photo and video.",
    ],
    deliverables: [
      "One-shot flights through buildings, halls and venues",
      "Flights over festival grounds, stages and crowds",
      "On-ride shots through and alongside attractions",
      "Drone footage of fireworks and light shows",
      "A stand-alone FPV video or footage edited into your aftermovie",
      "Pilot certified for A1, A2 and A3",
    ],
    process: {
      title: "How an FPV shoot works",
      steps: [
        {
          when: "Beforehand",
          title: "Plan and route",
          text: "We discuss what you want to show and map out a route that suits your venue.",
        },
        {
          when: "Beforehand",
          title: "Rules and safety",
          text: "With certificates A1, A2 and A3, we check what is allowed at your venue and agree on safety and the public.",
        },
        {
          when: "On the day",
          title: "Flying",
          text: "Weather permitting, we fly the route several times, so there is always a smooth, usable take.",
        },
        {
          when: "After the shoot",
          title: "Editing",
          text: "You receive an edited video, landscape or vertical, or the footage as part of your aftermovie.",
        },
      ],
    },
    faqs: [
      {
        question: "How is it different from a regular drone?",
        answer:
          "A regular drone mostly films calmly from above. An FPV drone is agile and flies close: through rooms, low over the grounds or alongside a ride, in one smooth movement.",
      },
      {
        question: "Can you fly anywhere?",
        answer:
          "Not everywhere. Ivan holds the A1, A2 and A3 certificates and knows the drone regulations. We discuss in advance what is possible under the rules and at your venue, and coordinate with the venue and any security team.",
      },
      {
        question: "Does flying depend on the weather?",
        answer:
          "Yes. We do not fly outdoors in strong wind, rain or fog, for safety and for image quality. We keep an eye on the forecast and agree on a backup slot or an alternative with you. Indoor flights do not depend on the weather.",
      },
      {
        question: "Can you fly indoors too?",
        answer:
          "Yes. Indoor flights in particular, for example through an exhibition hall, factory or office, make for striking footage.",
      },
      {
        question: "Can FPV be combined with photo and video?",
        answer:
          "Yes. You can book FPV on its own or alongside photo and video coverage, for example as the opening of your aftermovie.",
      },
    ],
    related: [
      { label: "Event aftermovies", href: "/aftermovie-laten-maken/" },
      { label: "Content for theme parks", href: "/pretparken/" },
      { label: "Photo and video for festivals", href: "/festivals/" },
    ],
  },

  festivals: {
    title: "Festivals and public events",
    navLabel: "Festivals",
    seoTitle: "Festival photographer and aftermovies",
    seoDescription:
      "Photography, aftermovies and FPV drone footage for festivals, city events, galas and large international events. Experience with up to 50,000 visitors.",
    summary: "Stage, crowd and atmosphere, from city festival and gala to international event.",
    heroTitle: "Photo and video for festivals",
    heroSubtitle:
      "The stage, the crowd and the moments in between. For festivals, city events, galas and large international events.",
    heroImageAlt: "Overview of a packed square during King's Day at the Hof in Amersfoort",
    introTitle: "Festival energy only lasts if the images are online fast.",
    introParagraphs: [
      "That is why you receive a selection of the strongest images right after the first festival day. You can post while visitors are still talking about it, and start ticket sales for the next edition with images of this one.",
      "We have worked at events with up to 50,000 visitors, from King's Day and Liberation Day in Amersfoort to large international multi-day events such as Spejdernes Lejr in Denmark and the World Scout Jamboree in South Korea. When there are several stages, our photographers follow one agreed style, so the result reads as a single story.",
      "We also cover galas and evening events: from the red carpet and reception to the full dance floor. Even in dark venues we deliver sharp, atmospheric images.",
    ],
    deliverables: [
      "First selection after the first festival day",
      "Full album within 24 hours of the last day",
      "Stage, crowd and atmosphere, in low light too",
      "Aftermovie and short reels for Instagram and TikTok",
      "Separate folders for artists and sponsors",
      "FPV drone over the grounds and stages, where the rules and venue allow it",
    ],
    faqs: [
      {
        question: "Do you cover multi-day festivals?",
        answer:
          "Yes. You receive a first selection after the first day, and the full album within 24 hours of the last day.",
      },
      {
        question: "Can artists get their own photos?",
        answer:
          "Yes. On request we deliver separate folders per artist or sponsor, so everyone can share their own images quickly.",
      },
      {
        question: "Can you shoot FPV drone footage?",
        answer:
          "Yes. FPV footage lets an aftermovie take off in a way a regular camera cannot. We discuss in advance what is possible at your venue and under the rules.",
      },
      {
        question: "How large are the events you work at?",
        answer:
          "From city festivals and galas to international events with tens of thousands of visitors. Ivan worked at the World Scout Jamboree in South Korea, among others.",
      },
    ],
    related: [
      { label: "Event aftermovies", href: "/aftermovie-laten-maken/" },
      { label: "FPV drone video", href: "/fpv-drone/" },
      { label: "Event photographer in Amersfoort", href: "/evenementen-fotograaf-videograaf-amersfoort/" },
    ],
  },

  pretparken: {
    title: "Theme parks and days out",
    navLabel: "Theme parks",
    seoTitle: "Theme park photographer and videographer",
    seoDescription:
      "Photographer and videographer for theme parks, attractions and seasonal events. Reels, campaign images and FPV drone, for Hellendoorn, Drievliet and others.",
    summary: "Social content, campaign images and FPV drone flights for parks, attractions and seasonal events.",
    heroTitle: "Photographer and videographer for theme parks",
    heroSubtitle:
      "Reels, campaign images and FPV drone flights for theme parks, visitor attractions and seasonal events such as Halloween and winter.",
    heroImageAlt: "Illuminated fairground ride with visitors in the evening",
    introTitle: "A park that is visible all year sells tickets all year.",
    introParagraphs: [
      "We help theme parks and visitor attractions stay visible on TikTok and Instagram, with a steady stream of reels that suits your park and your visitors. We also create campaign images and content around openings and seasonal events.",
      "We have worked for Avonturenpark Hellendoorn, Familiepark Drievliet, Halloween Vlaardingen, Halloween Rosmalen and Theme Park Science, among others.",
    ],
    sections: [
      {
        title: "What we made for parks",
        items: [
          {
            title: "Avonturenpark Hellendoorn",
            text: "Social content about the Halloween event, the rides, the food and drink and the mascots. For example, the top 3 scariest rides and a sketch with the mascots. We also shot FPV drone footage of the fireworks show.",
          },
          {
            title: "Familiepark Drievliet",
            text: "We made social content for the park all season. For example, reels around the opening of the StoomCycloon coaster and an on-ride video on Formule X.",
          },
          {
            title: "Halloween Vlaardingen and Rosmalen",
            text: "Aftermovies and promotional videos of haunted houses, actors and visitors, mostly in the dark.",
          },
          {
            title: "Theme Park Science",
            text: "Videos about Efteling, how a fairground ride is built and the opening of the indoor theme park Bommelwereld, among others.",
          },
        ],
      },
      {
        title: "The reach of our social videos",
        paragraphs: [
          "The short social videos we made in 2026 reached a combined average of 1.13 million views per month. 19 videos passed 100,000 views and the best-performing video reached 911,000.",
        ],
      },
    ],
    deliverables: [
      "Reels and short-form video for TikTok, Instagram and YouTube Shorts",
      "Several videos recorded efficiently on one shoot day",
      "Posting on your channels, in consultation with your marketing team",
      "Campaign and atmosphere photography of park and rides",
      "Content around new ride openings and seasonal events",
      "FPV drone flights through and over rides",
    ],
    process: {
      title: "How ongoing content works",
      steps: [
        {
          when: "Beforehand",
          title: "Content plan",
          text: "Themes, formats and seasons for the coming period, agreed with your marketing team.",
        },
        {
          when: "In the park",
          title: "Shoot day",
          text: "In one day we efficiently record several videos, enough for a whole period.",
        },
        {
          when: "After the shoot",
          title: "Editing",
          text: "Reels tailored to TikTok, Instagram and YouTube Shorts, with subtitles.",
        },
        {
          when: "Ongoing",
          title: "Posting",
          text: "We post the videos on your channels, so your park stays visible.",
        },
      ],
    },
    faqs: [
      {
        question: "How does ongoing social content work?",
        answer:
          "We plan a shoot day in your park and efficiently record several videos. We edit them and post them on your channels, spread over the period.",
      },
      {
        question: "Can you also do one-off productions?",
        answer:
          "Yes. For example for the opening of a new ride, a seasonal event or a campaign. You will receive a tailor-made proposal.",
      },
      {
        question: "Do you also work for play centres and experience centres?",
        answer:
          "Yes. We have a separate page for indoor venues such as play centres, trampoline parks, experience centres and museums, because light, space and privacy call for a different approach there.",
      },
      {
        question: "Do you deliver photos as well?",
        answer:
          "Yes. We take campaign and atmosphere photos of your park and rides, on busy days and in the evening too.",
      },
      {
        question: "Can you fly an FPV drone through rides?",
        answer:
          "Yes. With FPV we fly through or over a ride in one smooth shot. We discuss in advance what is possible at your venue and under the rules.",
      },
    ],
    related: [
      { label: "Play centres, experience centres and other indoor leisure", href: "/indoor-leisure-fotograaf-videograaf/" },
      { label: "FPV drone video", href: "/fpv-drone/" },
      { label: "Event aftermovies", href: "/aftermovie-laten-maken/" },
      { label: "Event photographer in Vlaardingen", href: "/evenementen-fotograaf-videograaf-vlaardingen/" },
    ],
  },
};
