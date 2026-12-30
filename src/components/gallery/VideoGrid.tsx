"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { BranchVideo } from "@/lib/types";
import { ui } from "@/lib/ui";
import { cn } from "@/lib/utils";

interface VideoGridProps {
  locale: Locale;
  videos: BranchVideo[];
  className?: string;
}

/** Returns the optional credit/context line shown under a video title. */
function getVideoNote(video: BranchVideo): string | undefined {
  return video.note ?? video.subtitle;
}

function getEmbedUrl(video: BranchVideo, autoplay: boolean) {
  if (video.type === "vimeo") {
    return `https://player.vimeo.com/video/${video.id}${autoplay ? "?autoplay=1" : ""}`;
  }
  return `https://www.youtube-nocookie.com/embed/${video.id}${autoplay ? "?autoplay=1" : ""}`;
}

// Shows a thumbnail first and loads the player only when someone presses play.
function VideoEmbed({ locale, video }: { locale: Locale; video: BranchVideo }) {
  const [playing, setPlaying] = useState(video.type === "vimeo");
  // Own thumbnail first, then YouTube's sharpest version, then the standard one.
  const candidates = [
    video.thumbnail,
    `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
  ].filter((src): src is string => Boolean(src));
  const [thumbIndex, setThumbIndex] = useState(0);
  const thumb = candidates[thumbIndex];

  if (playing) {
    return (
      <iframe
        src={getEmbedUrl(video, video.type !== "vimeo")}
        title={video.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group absolute inset-0 h-full w-full"
      aria-label={`${ui[locale].playVideo}: ${video.title}`}
    >
      {thumb && (
        // eslint-disable-next-line @next/next/no-img-element -- external or pre-sized thumbnail
        <img
          key={thumb}
          src={thumb}
          alt=""
          loading="lazy"
          onLoad={(e) => {
            // YouTube answers a missing maxres thumbnail with a 120px placeholder instead of an error.
            if (e.currentTarget.naturalWidth <= 120) setThumbIndex((i) => i + 1);
          }}
          onError={() => setThumbIndex((i) => i + 1)}
          className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
        />
      )}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-105">
          <Play className="ml-1 h-7 w-7 fill-current" />
        </span>
      </span>
    </button>
  );
}

// Placeholder for a video that is announced but not online yet.
function VideoComingSoon({ locale, video }: { locale: Locale; video: BranchVideo }) {
  return (
    <div
      role="img"
      aria-label={`${video.title}: ${ui[locale].videoSoon.toLowerCase()}`}
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-ink-foreground"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-current opacity-60">
        <Play className="ml-1 h-7 w-7" />
      </span>
      <span className="text-sm font-semibold uppercase tracking-wide opacity-80">{ui[locale].videoSoon}</span>
    </div>
  );
}

export function VideoGrid({ locale, videos, className }: VideoGridProps) {
  if (!videos || videos.length === 0) {
    return null;
  }

  return (
    <div className={cn("grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2", className)}>
      {videos.map((video, index) => {
        const note = getVideoNote(video);
        return (
          <figure key={(video.id || video.title) + index} className="space-y-3">
            <div className="relative aspect-video w-full overflow-hidden bg-ink">
              {video.comingSoon ? <VideoComingSoon locale={locale} video={video} /> : <VideoEmbed locale={locale} video={video} />}
            </div>
            <figcaption>
              <span className="font-semibold">{video.title}</span>
              {note && <span className="text-muted-foreground"> ({note.toLowerCase()})</span>}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
