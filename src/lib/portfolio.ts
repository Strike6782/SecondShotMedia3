import fs from "fs";
import path from "path";

import type { Locale } from "@/lib/i18n";
import type { BranchVideo } from "@/lib/types";

import english from "../../content/portfolio.en.json";

/** English titles and photo descriptions. Without one, the Dutch text is shown. */
const EN = english as {
  videoTitles: Record<string, string>;
  reelTitles: Record<string, string>;
  albumContext: Record<string, string>;
  photoAltOverrides: Record<string, string>;
};

/** YouTube or Vimeo video entry in the central portfolio manifest. */
export type PortfolioYoutubeVideo = {
  id: string;
  title: string;
  type?: "youtube" | "vimeo";
  note?: string;
  /** Own thumbnail under public/, e.g. "/images/thumbs/dakaccent.jpg". Defaults to YouTube's thumbnail. */
  thumbnail?: string;
  /** Reserved spot for a video that is not online yet. Fill in the id and remove this flag once it is. */
  comingSoon?: boolean;
  branches: string[];
  /** Optional position per page, e.g. { "fpv-drone": 99 } to show it last there. Others keep file order. */
  branchOrder?: Record<string, number>;
  featuredOnHomepage?: boolean;
  /** Position on the homepage (1 = first). */
  homepageOrder?: number;
};

/** Source reel entry: video file lives in reels-incoming/. */
export type PortfolioReelSource = {
  file: string;
  title: string;
  note?: string;
  branches: string[];
};

/** Photo album: a selection from a folder under public/gallery/. */
export type PortfolioGallery = {
  id: string;
  /** Folder under public/gallery/. Defaults to the id. */
  folder?: string;
  /** Optional file names to show, in this order. Without it, the whole folder is shown. */
  include?: string[];
  albumContext: string;
  branches: string[];
};

/** Global portfolio settings for homepage and city pages. */
export type PortfolioSettings = {
  homepageFeaturedReelCount?: number;
  homepageGalleryPerBranch: number;
  cityPageGalleryCount: number;
};

/** Central manifest for all portfolio media metadata. */
export type PortfolioData = {
  settings: PortfolioSettings;
  youtubeVideos: PortfolioYoutubeVideo[];
  reels: PortfolioReelSource[];
  galleries: PortfolioGallery[];
  photoAltOverrides: Record<string, string>;
};

const PORTFOLIO_PATH = path.join(process.cwd(), "content", "portfolio.json");

let cachedPortfolio: PortfolioData | null = null;

/** Loads the portfolio manifest from content/portfolio.json. */
export function getPortfolio(): PortfolioData {
  // In development, always re-read so portfolio.json edits show up without a server restart.
  if (cachedPortfolio && process.env.NODE_ENV === "production") {
    return cachedPortfolio;
  }

  if (!fs.existsSync(PORTFOLIO_PATH)) {
    throw new Error(`Portfolio manifest not found: ${PORTFOLIO_PATH}`);
  }

  const raw = fs.readFileSync(PORTFOLIO_PATH, "utf8");
  const parsed = JSON.parse(raw) as PortfolioData;

  if (!Array.isArray(parsed.youtubeVideos) || !Array.isArray(parsed.reels) || !Array.isArray(parsed.galleries)) {
    throw new Error("portfolio.json must contain youtubeVideos, reels, and galleries arrays.");
  }

  if (process.env.NODE_ENV === "production") {
    cachedPortfolio = parsed;
  }

  return parsed;
}

/** Maps a portfolio video entry to the shape used by VideoGrid. */
function toBranchVideo(video: PortfolioYoutubeVideo, locale: Locale): BranchVideo {
  return {
    id: video.id,
    title: (locale === "en" && EN.videoTitles[video.title]) || video.title,
    type: video.type,
    note: video.note,
    thumbnail: video.thumbnail,
    comingSoon: video.comingSoon || !video.id,
  };
}

/** Returns YouTube/Vimeo videos assigned to a branch page. */
export function getYoutubeVideosForBranch(branchSlug: string, locale: Locale): BranchVideo[] {
  return getPortfolio()
    .youtubeVideos.filter((video) => video.branches.includes(branchSlug))
    .map((video, index) => ({ video, position: video.branchOrder?.[branchSlug] ?? index }))
    .sort((a, b) => a.position - b.position)
    .map(({ video }) => toBranchVideo(video, locale));
}

/** Returns specific videos by id, in the given order. */
export function getVideosByIds(ids: string[], locale: Locale): BranchVideo[] {
  const byId = new Map(getPortfolio().youtubeVideos.map((video) => [video.id, video]));
  return ids.map((id) => {
    const video = byId.get(id);
    if (!video) throw new Error(`Video ${id} staat niet in content/portfolio.json`);
    return toBranchVideo(video, locale);
  });
}

/** Returns curated YouTube/Vimeo videos for the homepage. */
export function getFeaturedYoutubeVideos(locale: Locale): BranchVideo[] {
  return getPortfolio()
    .youtubeVideos.filter((video) => video.featuredOnHomepage && video.id && !video.comingSoon)
    .sort((a, b) => (a.homepageOrder ?? 99) - (b.homepageOrder ?? 99))
    .map((video) => toBranchVideo(video, locale));
}

/** Returns the photo albums assigned to a branch page. */
export function getGalleriesForBranch(branchSlug: string): PortfolioGallery[] {
  return getPortfolio().galleries.filter((gallery) => gallery.branches.includes(branchSlug));
}

/** Returns manual alt-text overrides for gallery images. */
export function getPhotoAltOverrides(locale: Locale): Record<string, string> {
  return locale === "en" ? EN.photoAltOverrides : getPortfolio().photoAltOverrides ?? {};
}

/** Returns album-level alt-text context prefixes keyed by gallery folder id. */
export function getAlbumContextMap(locale: Locale): Record<string, string> {
  if (locale === "en") return EN.albumContext;
  return Object.fromEntries(
    getPortfolio().galleries.map((gallery) => [gallery.id, gallery.albumContext])
  );
}

/** Returns the title of a reel in the given language. */
export function getReelTitle(title: string, locale: Locale): string {
  return (locale === "en" && EN.reelTitles[title]) || title;
}

/** Returns reel source entries for the optimize script. */
export function getReelSources(): PortfolioReelSource[] {
  return getPortfolio().reels;
}

/** Returns portfolio display settings. */
export function getPortfolioSettings(): PortfolioSettings {
  return getPortfolio().settings;
}
