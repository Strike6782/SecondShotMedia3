// Shared content types for pages, branches, and SEO.
export type FaqItem = {
  question: string;
  answer: string;
};

/** Extra text block on a landing page, optionally with a list of short items. */
export type ContentSection = {
  title: string;
  paragraphs?: string[];
  items?: { title: string; text: string }[];
};

/** Internal link to a related page. */
export type RelatedLink = {
  label: string;
  href: string;
};

export type BreadcrumbItem = {
  name: string;
  href: string;
};

export type BranchLogo = {
  src: string;
  alt: string;
  /** Show on a dark tile, for logos with white lettering. */
  dark?: boolean;
};

export type BranchVideo = {
  id: string;
  title: string;
  /** Optional credit or context, e.g. "Alleen montage" or "Alleen camerawerk". */
  note?: string;
  /** Optional own thumbnail (path under public/, e.g. /images/thumbs/naam.jpg). Defaults to YouTube's. */
  thumbnail?: string;
  /** @deprecated Use `note` instead. Kept for backwards compatibility. */
  subtitle?: string;
  type?: "youtube" | "vimeo";
  /** Reserved spot for a video that is not online yet: shows a placeholder instead of a player. */
  comingSoon?: boolean;
};

export type BranchTestimonial = {
  quote: string;
  author: string;
  role?: string;
};

