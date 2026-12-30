"use client";

import { usePathname } from "next/navigation";
import { LOCALES, switchLocalePath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { cn } from "@/lib/utils";

const LABELS: Record<Locale, string> = { nl: "Nederlands", en: "English" };

// NL/EN switch that leads to the same page in the other language. Plain links, so crawlers follow them
// too. The two languages have their own root layout, so switching is a normal page load.
export function LanguageSwitch({ locale, className }: { locale: Locale; className?: string }) {
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={ui[locale].languageLabel}
      className={cn("flex shrink-0 overflow-hidden rounded-[3px] border border-foreground/40 text-sm font-semibold", className)}
    >
      {LOCALES.map((option) =>
        option === locale ? (
          <span key={option} aria-current="true" className="bg-foreground px-2.5 py-1.5 text-background">
            <span aria-hidden>{option.toUpperCase()}</span>
            <span className="sr-only">{LABELS[option]}</span>
          </span>
        ) : (
          <a
            key={option}
            href={switchLocalePath(pathname, option)}
            hrefLang={option}
            lang={option}
            className="px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span aria-hidden>{option.toUpperCase()}</span>
            <span className="sr-only">{LABELS[option]}</span>
          </a>
        )
      )}
    </div>
  );
}
