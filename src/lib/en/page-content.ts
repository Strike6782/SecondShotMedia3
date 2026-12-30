import type { AddOn, DayStep } from "@/lib/page-content";
import type { ContentSection, FaqItem } from "@/lib/types";

// English version of src/lib/page-content.ts, with the same exports.

export const homeWork: ContentSection[] = [
  {
    title: "Some of what we have covered",
    items: [
      {
        title: "Trade shows and corporate events",
        text: "The WoTS 2026 trade show at Jaarbeurs Utrecht, Cybersec, Nico Campus and DakAccent's anniversary party.",
      },
      {
        title: "Theme parks",
        text: "Social content for Familiepark Drievliet all season. For Avonturenpark Hellendoorn, content about Halloween, rides, food and drink, and mascots.",
      },
      {
        title: "Festivals and public events",
        text: "King's Day, Liberation Day and Dias Latinos at the Hof in Amersfoort, Halloween Vlaardingen and Halloween Rosmalen.",
      },
      {
        title: "International",
        text: "The World Scout Jamboree in South Korea and Spejdernes Lejr in Denmark, with up to 50,000 visitors.",
      },
    ],
  },
];

export const eventDay: DayStep[] = [
  {
    when: "Beforehand",
    title: "Briefing",
    text: "The programme, the key moments and who covers what are all set.",
  },
  {
    when: "During the event",
    title: "Photo and video",
    text: "Discreet, without flash where possible, in one agreed style.",
  },
  {
    when: "Same day",
    title: "First selection",
    text: "The strongest images, ready for social media and press release.",
  },
  {
    when: "Within 24 hours",
    title: "Full album",
    text: "Edited, in high resolution and web format, through a link you can share.",
  },
  {
    when: "By arrangement",
    title: "Video",
    text: "Aftermovie, recap or highlights. We agree the delivery date with you per project.",
  },
];

export const workflow: DayStep[] = [
  {
    when: "Beforehand",
    title: "Enquiry and proposal",
    text: "You send the date, location, times and what you want to do with the images. Ivan contacts you personally, helps you work out what you need and sends a tailor-made quote.",
  },
  {
    when: "Weeks before",
    title: "Putting the team together",
    text: "Based on the programme, we decide how many photographers and videographers are needed and who they will be.",
  },
  {
    when: "The week before",
    title: "Briefing",
    text: "Everyone gets the same run sheet: the programme, the moments that really matter, speakers and sponsors, and who covers which room or part.",
  },
  {
    when: "On the day",
    title: "The shoot",
    text: "The team is on site well before the start and checks in with you one last time. Ivan remains your point of contact, even when he is behind the camera himself.",
  },
  {
    when: "Same day",
    title: "First selection",
    text: "A selection of the strongest photos, so you can post while the event is still on or has just ended.",
  },
  {
    when: "Within 24 hours",
    title: "Full album",
    text: "All photos edited in one style, in high resolution and web format, in an album you can share.",
  },
  {
    when: "By arrangement",
    title: "Video",
    text: "Aftermovie, recap or highlights, landscape and vertical. We agree the delivery date with you per project. Includes one round of revisions and licensed music.",
  },
];

export const addOns: AddOn[] = [
  {
    id: "fpv-drone",
    title: "FPV drone",
    text: "Smooth flights through an exhibition hall, over a festival site, through a ride or in one shot through your venue. Ivan holds the A1, A2 and A3 certificates and discusses in advance what is possible under the rules and at your venue.",
  },
  {
    id: "extra-team",
    title: "Extra photographer or videographer",
    text: "For several rooms, stages or halls at the same time, or for a multi-day event.",
  },
  {
    id: "interviews",
    title: "Interviews and highlights",
    text: "Short interviews with speakers, exhibitors or guests, edited into highlights for LinkedIn and your website.",
  },
  {
    id: "formaten",
    title: "Landscape and vertical",
    text: "Every video in the formats you need: 16:9 for website and screen, 9:16 for Reels, TikTok and Stories.",
  },
  {
    id: "mappen",
    title: "Folders per stand, artist or sponsor",
    text: "Everyone quickly finds their own images, so your partners post about your event too.",
  },
  {
    id: "ondertiteling",
    title: "Subtitles",
    text: "Dutch or English subtitles, so videos also work without sound.",
  },
];

export const homeContent = {
  faqs: [
    {
      question: "What kind of events do you work for?",
      answer:
        "Corporate events such as trade shows, conferences and company parties, festivals, galas and public events, and leisure: theme parks, indoor play centres, experience centres and other visitor attractions. Always with photo, video or both, and with an FPV drone if you like.",
    },
    {
      question: "How soon will I receive the photos?",
      answer: "You receive a first selection the same day. The full edited album follows within 24 hours.",
    },
    {
      question: "How much does it cost?",
      answer:
        "That differs per event. Contact Ivan for a tailor-made quote. We are happy to help you work out what you need.",
    },
    {
      question: "Do you work throughout the Netherlands?",
      answer:
        "Yes. We are based in Utrecht and work throughout the Netherlands. For international events we agree on travel and accommodation in advance.",
    },
    {
      question: "Who will I be dealing with?",
      answer:
        "Ivan Balkenende, the founder. He writes the proposal, briefs the team and is your point of contact on the day itself.",
    },
  ] satisfies FaqItem[],
};

export const overContactContent = {
  definition:
    "Ivan Balkenende founded Second Shot Media and is your point of contact. Together with a regular pool of photographers, videographers and editors, he covers events throughout the Netherlands.",
  faqs: [
    {
      question: "Where is Second Shot Media based?",
      answer: "In Utrecht. We work throughout the Netherlands and internationally on request.",
    },
    {
      question: "How do I request a quote?",
      answer:
        "Fill in the form on this page or email ivan@secondshotmedia.nl. Include the date, location, times and what you want to do with the images. Ivan will then contact you personally.",
    },
    {
      question: "Who are the photographers and videographers?",
      answer:
        "A regular pool of freelance photographers, videographers and editors. Everyone works to the same briefing and in the same style.",
    },
    {
      question: "Can I work with you?",
      answer:
        "There are no openings at the moment; our team is complete. If a place becomes available, you will find it on the Work with us page.",
    },
  ] satisfies FaqItem[],
};

export const werkenBijContent = {
  definition:
    "Second Shot Media works with freelance photographers, videographers and editors throughout the Netherlands on a project basis. There are no permanent full-time positions.",
  faqs: [
    {
      question: "Are you currently looking for new creators?",
      answer:
        "No. Our team of photographers, videographers and editors is complete at the moment. If a place becomes available, we will post it on this page.",
    },
    {
      question: "Are these permanent jobs?",
      answer: "No. We work with freelancers on a project basis, not as an employer.",
    },
  ] satisfies FaqItem[],
};

export function getCityDefinition(cityName: string): string {
  return `Photography and video for trade shows, conferences, company parties and festivals in ${cityName}. Second Shot Media is based in Utrecht and works throughout the Netherlands.`;
}

export function getCityFaqs(cityName: string): FaqItem[] {
  return [
    {
      question: `Does Second Shot Media work in ${cityName}?`,
      answer: `Yes. We cover events in ${cityName} and throughout the Netherlands, from our base in Utrecht.`,
    },
    {
      question: "How soon will I receive the photos?",
      answer: "A first selection the same day, the full album within 24 hours.",
    },
    {
      question: "How do I request a quote?",
      answer:
        "Email ivan@secondshotmedia.nl with the date, location, times and what you want to do with the images. We are happy to help you work out what you need.",
    },
  ];
}
