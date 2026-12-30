import type { BranchText } from "@/lib/branches";

// English texts for the pages in src/lib/services.ts, keyed by slug. Links use the Dutch path;
// the site turns them into the English address.
export const serviceTexts: Record<string, BranchText> = {
  "beurs-en-congresfotograaf": {
    title: "Trade show and conference photography",
    navLabel: "Trade shows",
    seoTitle: "Conference and trade show photographer, Netherlands",
    seoDescription:
      "Conference and trade show photographer based in Utrecht, for WoTS at Jaarbeurs among others. First selection the same day, full album within 24 hours.",
    summary: "Show floor, stands, speakers and networking in photo and video.",
    heroTitle: "Trade show and conference photographer",
    heroSubtitle:
      "At Jaarbeurs Utrecht and exhibition venues throughout the Netherlands. Show floor, stands and speakers, with the first images the same day.",
    heroImageAlt: "Visitors at a stand during the WoTS 2026 trade show in Jaarbeurs Utrecht",
    introTitle: "Show how busy it was, and what it was about.",
    introParagraphs: [
      "You sell a trade show or conference a year ahead. Exhibitors want to see that visitors came, speakers want a good photo and sponsors want their name in the picture. That is why we do not only photograph overviews, but also the conversations at the stands, the room during a presentation and the moments in between.",
      "In 2026 we covered the WoTS trade show at Jaarbeurs in Utrecht, with its Industry, Electronics and Laboratory worlds. Alongside the photos we made an aftermovie, an extended aftermovie and a welcome video for visitors. You can see the result below.",
      "Beforehand, everyone on the team gets the same run sheet, with the speakers, sponsors and programme items that must not be missed. When there are several rooms or halls, we assign a photographer or videographer to each one. You keep one point of contact.",
    ],
    deliverables: [
      "Overviews of the show floor, plenary room and breakouts",
      "Speakers and panels, without flash where possible",
      "Stands with visitors, demonstrations and conversations",
      "Networking drinks, reception and registration",
      "Folders per stand, speaker or sponsor on request",
      "Aftermovie, speaker highlights and short interviews",
    ],
    sections: [
      {
        title: "A photographer for your trade show at Jaarbeurs Utrecht",
        paragraphs: [
          "Second Shot Media is based in Utrecht. In September 2026 we photographed and filmed the WoTS trade show at Jaarbeurs: four days, with three worlds under one roof. We covered the show floor, stands, demonstrations and speakers for each world separately, so every world has its own images.",
        ],
        items: [
          {
            title: "For organisers",
            text: "The whole show in pictures, from build-up and opening to speakers and networking drinks. With several photographers when halls run at the same time.",
          },
          {
            title: "For exhibitors",
            text: "Your stand with visitors, demonstrations and conversations, plus team photos and short videos for LinkedIn.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Do you also work for exhibitors, or only for organisers?",
        answer:
          "Both. As an exhibitor you can hire us for photo and video of your stand. As an organiser you can have the whole show covered, with a folder per stand on request.",
      },
      {
        question: "Can we share photos while the trade show or conference is still running?",
        answer:
          "Yes. You receive a first selection the same day, so you can post while the event is still on or has just ended. The full album follows within 24 hours.",
      },
      {
        question: "Do you work at Jaarbeurs?",
        answer:
          "Yes. In 2026 we covered the WoTS trade show there in photo and video. We are based in Utrecht and also work in exhibition halls and conference venues in the rest of the Netherlands.",
      },
      {
        question: "How many photographers does a trade show or conference need?",
        answer:
          "That depends on the programme and on how many rooms or halls run at the same time. Send us the programme and we will advise you on how many people you need.",
      },
      {
        question: "Can you fly an FPV drone through the exhibition hall?",
        answer:
          "Often, yes, for example before opening or at an agreed time. We check with the venue in advance what is possible and safe.",
      },
    ],
    related: [
      { label: "WoTS 2026 trade show at Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "Corporate events and company parties", href: "/zakelijke-evenementen/" },
      { label: "Event aftermovies", href: "/aftermovie-laten-maken/" },
      { label: "Event photographer in Utrecht", href: "/evenementen-fotograaf-videograaf-utrecht/" },
    ],
  },

  "aftermovie-laten-maken": {
    title: "Aftermovies",
    navLabel: "Aftermovie",
    seoTitle: "Event aftermovie: filmed and edited by one team",
    seoDescription:
      "An aftermovie of your trade show, company party or festival in the Netherlands. From run sheet to edit, landscape and vertical, with FPV drone as an option.",
    summary: "Aftermovies of trade shows, company parties, festivals and public events.",
    heroTitle: "An aftermovie of your event",
    heroSubtitle:
      "For trade shows, company parties, festivals and public events. Filmed and edited by one team, landscape and vertical.",
    heroImageAlt: "Packed square in front of the stage during King's Day at the Hof in Amersfoort",
    introTitle: "A good aftermovie works for your next edition.",
    introParagraphs: [
      "People who were there share it. People who were not see what they missed. That is why every aftermovie starts with the question of what you will use it for: ticket sales, recruiting exhibitors and sponsors, internal communication or social media. That decides what we film, how long the video is and which versions you get.",
      "We made aftermovies of the WoTS trade show at Jaarbeurs Utrecht, Halloween Vlaardingen, Halloween Rosmalen and the World Scout Jamboree in South Korea, among others. You can watch them below.",
      "We do the editing ourselves, with licensed music, so you can put the video online without worries. Want a shot people remember? Then we open with an FPV flight through your venue or over the grounds, where the rules and the location allow it.",
    ],
    deliverables: [
      "Aftermovie for website, YouTube and big screen (16:9)",
      "Short vertical versions for Reels, TikTok and Stories (9:16)",
      "Licensed music",
      "One round of revisions included",
      "Subtitles in Dutch or English, on request",
      "FPV drone footage and interviews as an extra",
    ],
    process: {
      title: "How we make your aftermovie",
      steps: [
        {
          when: "Beforehand",
          title: "Goal and run sheet",
          text: "We discuss what you will use the video for and which moments have to be in it.",
        },
        {
          when: "On the day",
          title: "Filming",
          text: "Build-up, arrival, programme, crowd and atmosphere. With more videographers when there are several stages or rooms.",
        },
        {
          when: "After the event",
          title: "Editing",
          text: "We edit to music that suits your event, in the colours and style of your organisation.",
        },
        {
          when: "By arrangement",
          title: "Revisions and delivery",
          text: "You give feedback on the first version. Then you receive the video in all agreed formats.",
        },
      ],
    },
    faqs: [
      {
        question: "How much does an aftermovie cost?",
        answer:
          "That depends on the length of your event, the number of videographers, the versions you need and whether you want an FPV drone. You receive a tailor-made quote in advance.",
      },
      {
        question: "How long is an aftermovie?",
        answer:
          "For social media, a short version of about a minute works best. For your website or a presentation it can be longer. We often make both from the same footage.",
      },
      {
        question: "When will the aftermovie be ready?",
        answer:
          "We agree the delivery date with you per project. If you have a deadline, such as the start of ticket sales, let us know in advance and we will plan the edit around it.",
      },
      {
        question: "Can we combine the aftermovie with photos?",
        answer:
          "Yes. The photographer and videographer then work from the same run sheet. You receive the photos within 24 hours, with a first selection the same day.",
      },
      {
        question: "Can we use the music everywhere?",
        answer:
          "We use licensed music. The proposal states where you may use the video, for example on your website, on social media and in presentations.",
      },
    ],
    related: [
      { label: "FPV drone video", href: "/fpv-drone/" },
      { label: "Photo and video for festivals", href: "/festivals/" },
      { label: "Trade show and conference photographer", href: "/beurs-en-congresfotograaf/" },
    ],
  },

  "fotograaf-utrecht": {
    title: "Photographer in Utrecht",
    navLabel: "Photographer Utrecht",
    seoTitle: "Photographer in Utrecht for corporate events",
    seoDescription:
      "Photographer in Utrecht for conferences, networking events, trade shows and company parties. First selection the same day, full edited album within 24 hours.",
    summary: "Photography of conferences, networking events, trade shows and company parties in Utrecht.",
    heroTitle: "Photographer in Utrecht for corporate events",
    heroSubtitle:
      "Conferences, networking events, trade shows and company parties. The first photos the same day, the full album within 24 hours.",
    heroImageAlt: "Guests in conversation during networking drinks in Utrecht",
    introTitle: "Photos people are happy to see themselves in.",
    introParagraphs: [
      "Second Shot Media photographs corporate events in Utrecht. We look for the conversations, the laugh after a good question and the room that is listening, and just as much for the speakers, partners and details you need for your event report.",
      "We know the city and its venues. In 2026 we photographed the WoTS trade show at Jaarbeurs, and Nico Campus, among others, at Munthuys. Munthuys, the event venue in the former Dutch Mint building, lists us as a partner for photography and video.",
      "Founder Ivan Balkenende goes through the programme with you and is often behind the camera himself. If rooms run at the same time, a second photographer who works in the same style comes along.",
    ],
    deliverables: [
      "Speakers, audience and Q&A sessions",
      "Networking and spontaneous conversations",
      "Venue, styling, catering and details",
      "Group photos and portraits during the event",
      "First selection the same day, for LinkedIn and press",
      "Full edited album within 24 hours, in high resolution and web format",
    ],
    sections: [
      {
        title: "What companies in Utrecht hire us for",
        items: [
          {
            title: "Conference or seminar",
            text: "Speakers in sharp focus, even in a dark room and without flash where possible. Plus the audience, the workshops and the breaks.",
          },
          {
            title: "Networking drinks or client event",
            text: "Relaxed images of your guests, without anyone having to pose.",
          },
          {
            title: "Trade show at Jaarbeurs",
            text: "The show floor, stands and demonstrations. For the organiser or for a single exhibitor.",
          },
          {
            title: "Company party or anniversary",
            text: "From the reception and speech to the full dance floor, with the atmosphere as you remember it.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How much does an event photographer in Utrecht cost?",
        answer:
          "That depends on the number of hours, the number of photographers and what you want to do with the photos. Send us the date, location and programme and you will receive a tailor-made quote.",
      },
      {
        question: "How soon will we receive the photos?",
        answer:
          "You receive a first selection the same day. The full edited album follows within 24 hours, through a link you can share.",
      },
      {
        question: "Which venues in Utrecht have you worked at?",
        answer:
          "Jaarbeurs, during the WoTS 2026 trade show, and Munthuys, during Nico Campus 2026, among others. We look into any other venue in advance, so we know the light and the space.",
      },
      {
        question: "Do you use flash?",
        answer:
          "As little as possible. During presentations we work without flash where we can, so speakers and audience are not distracted.",
      },
      {
        question: "Can you film as well?",
        answer:
          "Yes. For an aftermovie, recap or interviews, a separate videographer comes along. Photographer and videographer follow the same run sheet.",
      },
    ],
    related: [
      { label: "Event photographer in Utrecht", href: "/evenementen-fotograaf-videograaf-utrecht/" },
      { label: "Videographer in Utrecht", href: "/videograaf-utrecht/" },
      { label: "Trade show and conference photographer", href: "/beurs-en-congresfotograaf/" },
      { label: "WoTS 2026 trade show at Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "How to hire an event photographer", href: "/fotograaf-videograaf-inhuren/" },
    ],
  },

  "videograaf-utrecht": {
    title: "Videographer in Utrecht",
    navLabel: "Videographer Utrecht",
    seoTitle: "Event videographer in Utrecht for corporate events",
    seoDescription:
      "Event videographer in Utrecht for trade shows, conferences and company parties. Aftermovie, recap, interviews and vertical video, as for WoTS at Jaarbeurs.",
    summary: "Aftermovies, recaps and interviews of corporate events in Utrecht and the rest of the Netherlands.",
    heroTitle: "Event videographer in Utrecht",
    heroSubtitle:
      "Aftermovies, recaps, interviews and vertical video of your trade show, conference or company party. Based in Utrecht, with one point of contact.",
    heroImageAlt: "The Second Shot Media team with cameras and microphone during the WoTS 2026 trade show in Jaarbeurs Utrecht",
    introTitle: "One event, video for months.",
    introParagraphs: [
      "Second Shot Media is an event videographer in Utrecht. We film trade shows, conferences, networking events, anniversaries and company parties. Beforehand we discuss what you will use the video for: looking back, recruiting participants for the next edition, internal communication or LinkedIn.",
      "At Jaarbeurs in 2026 we made three videos for the WoTS trade show: a welcome video for visitors, a short aftermovie and an extended aftermovie. We also made the recap of Nico Campus and the video of DakAccent's anniversary party. You can watch them below.",
      "Founder Ivan Balkenende is your point of contact from first enquiry to delivery and is often behind the camera himself. When there are several rooms or a full programme, a team comes along that works from the same run sheet.",
    ],
    deliverables: [
      "Aftermovie or recap for website and presentations (16:9)",
      "Vertical video for LinkedIn, Instagram and TikTok (9:16)",
      "Interviews with speakers, visitors and exhibitors",
      "Highlights of presentations and panel discussions",
      "Licensed music and one round of revisions",
      "FPV drone footage as an extra",
    ],
    sections: [
      {
        title: "Which video suits your event",
        items: [
          {
            title: "Trade show or industry event",
            text: "A short aftermovie for a quick impression and a longer one for exhibitors and partners. If you like, a welcome video for visitors beforehand.",
          },
          {
            title: "Conference or seminar",
            text: "A recap with the core of the programme, plus separate speaker clips you can still share weeks later.",
          },
          {
            title: "Company party or anniversary",
            text: "An atmospheric video with speeches, conversations and the dance floor, for colleagues and the intranet.",
          },
          {
            title: "Opening or venue",
            text: "A one-shot FPV flight through your building or over the grounds, where the rules and the location allow it.",
          },
        ],
      },
    ],
    process: {
      title: "From enquiry to video",
      steps: [
        {
          when: "Beforehand",
          title: "Goal and run sheet",
          text: "You tell us what you want from the video. We write a proposal and set out which moments have to be in it.",
        },
        {
          when: "On the day",
          title: "Filming",
          text: "We work compactly, so your programme simply carries on and guests hardly notice us.",
        },
        {
          when: "After the event",
          title: "Editing",
          text: "A clear structure, music that fits and images in the style of your organisation.",
        },
        {
          when: "By arrangement",
          title: "Revisions and delivery",
          text: "You give feedback on the first version and receive the video in all agreed formats.",
        },
      ],
    },
    faqs: [
      {
        question: "How much does a videographer in Utrecht cost?",
        answer:
          "That depends on the number of hours on location, the number of videographers, the versions you need and extras such as an FPV drone. You receive a tailor-made quote in advance, so you know where you stand.",
      },
      {
        question: "Do you film at Jaarbeurs Utrecht?",
        answer:
          "Yes. In 2026 we filmed the four-day WoTS trade show there. That resulted in a welcome video, an aftermovie and an extended aftermovie.",
      },
      {
        question: "Can you take photos as well?",
        answer:
          "Yes. You can book photo and video separately or together. For a combination, a separate photographer and videographer come along who follow the same run sheet. You receive a first selection of photos the same day and the full album within 24 hours.",
      },
      {
        question: "When will the video be ready?",
        answer:
          "We agree the delivery date with you per project. If you have a fixed deadline, please mention it in your enquiry.",
      },
      {
        question: "Do you also work outside Utrecht?",
        answer: "Yes. We are based in Utrecht and film throughout the Netherlands, and abroad on request.",
      },
    ],
    related: [
      { label: "WoTS 2026 trade show at Jaarbeurs", href: "/werk/wots-2026-jaarbeurs-utrecht/" },
      { label: "Event aftermovies", href: "/aftermovie-laten-maken/" },
      { label: "Event photographer in Utrecht", href: "/evenementen-fotograaf-videograaf-utrecht/" },
      { label: "FPV drone video", href: "/fpv-drone/" },
    ],
  },

  "indoor-leisure-fotograaf-videograaf": {
    title: "Play centres, experience centres and indoor leisure",
    navLabel: "Indoor leisure",
    seoTitle: "Photo and video for play centres and experience centres",
    seoDescription:
      "Photographer and videographer for indoor play centres, trampoline parks, experience centres, museums and other leisure. Photo, reels and FPV drone in one day.",
    summary: "Photo, reels and FPV drone for play centres, trampoline parks, experience centres and museums.",
    heroTitle: "Photographer and videographer for play centres and experience centres",
    heroSubtitle:
      "Also for trampoline parks, indoor theme parks, museums and other indoor days out. Images that make people feel what it is like to be there.",
    heroImageAlt: "Laughing visitor crawling through the rotating barrel of a funhouse",
    introTitle: "Nobody books an empty room. Show the fun.",
    introParagraphs: [
      "Parents, groups of friends and companies decide whether to visit you based on your photos and videos. A photo of an empty hall shows how big it is, but not how much fun it is. That is why we photograph and film the activity itself: people climbing, jumping, racing, solving puzzles and laughing.",
      "Filming indoors is a craft of its own. The light is often coloured, dark or mixed, spaces are tight and everything moves. We know this from rides, haunted houses, exhibition halls and dark venues, and we adapt camera, light and route to it.",
    ],
    deliverables: [
      "Photos of activities, atmosphere, food and drink, and parties",
      "Main video for your website and ads",
      "Vertical reels for TikTok, Instagram and YouTube Shorts",
      "One-shot FPV drone flight through your venue",
      "Point-of-view footage from the participant",
      "Images for children's parties, groups and company outings",
    ],
    sections: [
      {
        title: "Our experience with indoor attractions and leisure",
        items: [
          {
            title: "Bommelwereld, indoor theme park in Groenlo",
            text: "For Theme Park Science we worked on the video about the opening of this indoor theme park. You can watch the video below.",
          },
          {
            title: "De Windjager, indoor attraction at Madurodam",
            text: "We also worked on the video about this indoor dark ride for Theme Park Science.",
          },
          {
            title: "Haunted houses and Halloween",
            text: "Aftermovies of Halloween Vlaardingen and Halloween Rosmalen. Actors, effects and visitors, mostly in the dark.",
          },
          {
            title: "Familiepark Drievliet and Avonturenpark Hellendoorn",
            text: "Social content for Drievliet all season. For Hellendoorn, social content about the Halloween event, the rides, the food and drink and the mascots.",
          },
        ],
      },
      {
        title: "What works for each type of venue",
        items: [
          {
            title: "Indoor play centres",
            text: "Action at children's eye level, an overview for parents and separate images of parties and catering. Preferably with a fixed group of children whose parents gave permission in advance.",
          },
          {
            title: "Trampoline parks, climbing halls and karting",
            text: "Speed and height. Short shots, slow motion and point of view, with an FPV flight that shows the whole hall in one go.",
          },
          {
            title: "Experience centres, VR and gaming",
            text: "Here the visitor's reaction is stronger than the screen. We combine faces, hands and the experience itself, and allow for flickering screens and LED light.",
          },
          {
            title: "Museums, visitor centres and exhibitions",
            text: "Calm, detail and space. We work without flash and agree in advance what may and may not be shown.",
          },
          {
            title: "Escape rooms, bowling and other group outings",
            text: "Show the group without giving away the solution. Useful for attracting company outings and groups of friends.",
          },
          {
            title: "Holiday parks and indoor pools",
            text: "From the facilities to the family moment, at quiet times so guests are not disturbed.",
          },
        ],
      },
      {
        title: "During opening hours, or just before",
        paragraphs: [
          "A full hall gives energy, a quiet hall gives control. We often plan the FPV flight and the staged scenes before you open, and the atmosphere shots after that. One shoot day then gives you enough for a whole period.",
          "Beforehand we agree how you inform visitors and who may be recognisable. For children we work with their parents' permission. We help you think through consent forms, signs at the entrance and a regular group of participants.",
        ],
      },
    ],
    process: {
      title: "How a shoot day runs",
      steps: [
        {
          when: "Beforehand",
          title: "Visit and shot list",
          text: "We look at your venue, the light and the visitor route, and draw up a list together of the images you need.",
        },
        {
          when: "Before opening",
          title: "FPV and staged scenes",
          text: "Drone flight and staged scenes with participants who gave permission in advance.",
        },
        {
          when: "During opening hours",
          title: "Atmosphere and activity",
          text: "Photo and video of the real buzz, without getting in visitors' way.",
        },
        {
          when: "After the shoot",
          title: "Editing and delivery",
          text: "Photos edited in one style, video in landscape and vertical, ready for website, ads and social media.",
        },
      ],
    },
    faqs: [
      {
        question: "Do you have experience with indoor attractions?",
        answer:
          "Yes. We worked on videos about the indoor theme park Bommelwereld and the indoor attraction De Windjager at Madurodam, both for Theme Park Science. We also filmed haunted houses at Halloween and made social content for Drievliet and Hellendoorn.",
      },
      {
        question: "Can you fly a drone indoors?",
        answer:
          "Often, yes. With an FPV drone we fly through halls and corridors and past attractions in one smooth shot. We check with you in advance whether it can be done safely and fly without visitors nearby.",
      },
      {
        question: "How do you deal with children in the images?",
        answer:
          "We only show children recognisably with their parents' permission. The easiest way is a fixed group of participants you invite in advance. We help you prepare.",
      },
      {
        question: "Do we have to close for a shoot day?",
        answer:
          "Usually not. We plan the drone flight and staged scenes before opening time and record the rest while you are open.",
      },
      {
        question: "Can you record enough content for a whole year?",
        answer:
          "Often one or two shoot days are enough, with seasons and promotions planned in advance. If you want new videos more often, we schedule regular shoot days.",
      },
      {
        question: "How much does a photographer or videographer for a play centre or experience centre cost?",
        answer:
          "That depends on the number of shoot days, the number of videos and whether you want an FPV drone. You receive a tailor-made quote in advance.",
      },
    ],
    related: [
      { label: "Photographer and videographer for theme parks", href: "/pretparken/" },
      { label: "FPV drone video", href: "/fpv-drone/" },
      { label: "How to hire an event photographer or videographer", href: "/fotograaf-videograaf-inhuren/" },
    ],
  },
};
