import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { localizePath, type Locale } from "@/lib/i18n";
import { CONTACT_FORM_HREF } from "@/lib/site";
import { ui } from "@/lib/ui";

interface HeroProps {
  locale: Locale;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  /** The photo shows people: make the hero taller and keep their faces above the text. */
  portrait?: boolean;
  /** Show the request button (and an optional secondary link). */
  showCta?: boolean;
  secondary?: { label: string; href: string };
  className?: string;
  size?: "page" | "home";
}

// Photo-led hero: the image carries the page, the text sits bottom-left like a caption.
export function Hero({
  locale,
  title,
  subtitle,
  image,
  imageAlt = "",
  portrait = false,
  showCta = true,
  secondary,
  className,
  size = "page",
}: HeroProps) {
  const tall = size === "home";

  return (
    <section
      className={cn(
        "relative isolate flex overflow-hidden bg-ink text-ink-foreground",
        image ? (portrait ? "min-h-[90svh]" : tall ? "min-h-[78svh]" : "min-h-[62svh]") : "min-h-[38svh]",
        className
      )}
    >
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className={cn("-z-20 object-cover", portrait && "object-[38%_12%] md:object-[50%_12%]")}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f1a2b] via-[#0f1a2b]/55 to-[#0f1a2b]/10" />
        </>
      )}

      <div className="container mt-auto max-w-screen-2xl pb-12 pt-28 md:pb-16">
        <div className={cn("space-y-6", !tall && "max-w-4xl")}>
          <h1
            className={cn(
              "display",
              tall
                ? // Scales with the viewport from md up so every sentence stays on one line.
                  "text-[3.25rem] md:text-[min(6.5rem,calc((100vw-5rem)/10.8))]"
                : "text-5xl sm:text-6xl lg:text-7xl"
            )}
          >
            {title.split("\n").map((line, index) => (
              <Fragment key={line}>
                {/* Invisible space: search engines otherwise read the sentences as one word. */}
                {index > 0 && " "}
                <span className={cn("block", tall && "md:whitespace-nowrap")}>{line}</span>
              </Fragment>
            ))}
          </h1>
          <p className="lede max-w-2xl text-lg text-white/85 sm:text-xl">{subtitle}</p>
          {(showCta || secondary) && (
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              {showCta && (
                <Button size="lg" asChild>
                  <Link href={localizePath(CONTACT_FORM_HREF, locale)}>{ui[locale].requestProposal}</Link>
                </Button>
              )}
              {secondary && (
                <Button size="lg" variant="outlineOnDark" asChild>
                  <Link href={secondary.href}>{secondary.label}</Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
