import type { Locale } from "@/lib/i18n";

// Short interface texts used by shared components. Page copy lives with the page itself.
const nl = {
  skipToContent: "Naar de inhoud",
  logoLabel: "Second Shot Media, naar de homepage",
  menuOpen: "Menu openen",
  menuClose: "Menu sluiten",
  languageLabel: "Taal",
  requestProposal: "Voorstel aanvragen",
  howWeWork: "Zo werken wij",
  home: "Home",
  faqTitle: "Veelgestelde vragen",
  relatedTitle: "Bekijk ook",
  testimonialsTitle: "Wat opdrachtgevers zeggen",
  dayTitle: "Zo verloopt de dag",
  galleryEmpty: "Geen afbeeldingen gevonden in deze galerij.",
  enlarge: "Vergroot",
  close: "Sluiten",
  previousPhoto: "Vorige foto",
  nextPhoto: "Volgende foto",
  playVideo: "Speel video af",
  videoSoon: "Video volgt binnenkort",
};

const en: typeof nl = {
  skipToContent: "Skip to content",
  logoLabel: "Second Shot Media, go to the homepage",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  languageLabel: "Language",
  requestProposal: "Request a quote",
  howWeWork: "How we work",
  home: "Home",
  faqTitle: "Frequently asked questions",
  relatedTitle: "See also",
  testimonialsTitle: "What clients say",
  dayTitle: "How the day runs",
  galleryEmpty: "No images found in this gallery.",
  enlarge: "Enlarge",
  close: "Close",
  previousPhoto: "Previous photo",
  nextPhoto: "Next photo",
  playVideo: "Play video",
  videoSoon: "Video coming soon",
};

export const ui: Record<Locale, typeof nl> = { nl, en };
