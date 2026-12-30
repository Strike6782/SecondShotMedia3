// Site-wide constants for URLs, contact, and entity data (SEO / schema).
// Must match the domain Vercel serves (secondshotmedia.nl redirects to www), or canonicals and the sitemap point at a redirect.
export const SITE_URL = "https://www.secondshotmedia.nl";
export const SITE_NAME = "Second Shot Media";
export const CONTACT_EMAIL = "ivan@secondshotmedia.nl";

// Every "Voorstel aanvragen" button leads to the request form (Dutch path, see localizePath).
export const CONTACT_FORM_HREF = "/over-en-contact/#contact";
export const OFFERTE_MAILTO = `mailto:${CONTACT_EMAIL}`;
export const CONTACT_INSTAGRAM = "https://instagram.com/secondshotmedia";
export const CONTACT_LINKEDIN = "https://www.linkedin.com/in/ivan-balkenende/";
/** Google Business Profile of Second Shot Media. */
export const CONTACT_GOOGLE = "https://www.google.com/maps?cid=16310138046974032934";
export const KVK = "92016421";
export const BTW_ID = "NL004604590B73";

// Business address (matches algemene voorwaarden).
export const BUSINESS_STREET = "Cambridgelaan 293";
export const BUSINESS_POSTAL_CODE = "3584 DZ";
export const BUSINESS_CITY = "Utrecht";
export const BUSINESS_COUNTRY = "NL";
export const SITE_LOGO = `${SITE_URL}/images/logo-wordmark.png`;
export const SITE_TAGLINE = "Elk bijzonder moment verdient een tweede kans om te schitteren.";
export const SITE_TAGLINE_EN = "Every special moment deserves a second chance to shine.";

export const AGENCY_TAGLINE = "Foto en video voor events";

export const AGENCY_DEFINITION =
  "Second Shot Media legt zakelijke events, bedrijfsfeesten, festivals, pretparken en andere leisurelocaties vast in foto en video. Gevestigd in Utrecht, actief door heel Nederland, met Ivan Balkenende als vast aanspreekpunt van aanvraag tot levering.";

export const AGENCY_DEFINITION_EN =
  "Second Shot Media covers corporate events, company parties, festivals, theme parks and other leisure venues in photo and video. Based in Utrecht and working throughout the Netherlands, with Ivan Balkenende as your point of contact from first enquiry to delivery.";

// Drop a group photo at this path and the team sections show it automatically.
export const TEAM_PHOTO = "/images/team.jpg";

// Delivery promise, used across the site. Keep these in line with what the team can deliver.
export const DELIVERY = {
  previews: "Eerste selectie dezelfde dag",
  album: "Volledig album binnen 24 uur",
};

// Kept for backwards compatibility in imports.
export const STUDIO_DEFINITION = AGENCY_DEFINITION;
