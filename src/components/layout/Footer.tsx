import Link from "next/link";
import { getBranches } from "@/lib/branches";
import { localizePath, type Locale } from "@/lib/i18n";
import { getServicePages } from "@/lib/services";
import { BTW_ID, CONTACT_EMAIL, CONTACT_INSTAGRAM, CONTACT_LINKEDIN, KVK, OFFERTE_MAILTO } from "@/lib/site";

const nl = {
  intro:
    "Fotograaf en videograaf voor zakelijke events, bedrijfsfeesten, festivals, pretparken en andere leisure. Gevestigd in Utrecht, actief door heel Nederland.",
  services: "Diensten",
  follow: "Volg ons",
  terms: "Algemene voorwaarden",
  privacy: "Privacy",
  kvk: "KvK",
  vat: "Btw-id",
  links: [
    { label: "Werkwijze", path: "/werkwijze/" },
    { label: "Over ons en contact", path: "/over-en-contact/" },
    { label: "Werkgebied", path: "/werkgebied/" },
    { label: "Eventfotograaf Amsterdam", path: "/evenementen-fotograaf-videograaf-amsterdam/" },
    { label: "Eventfotograaf Utrecht", path: "/evenementen-fotograaf-videograaf-utrecht/" },
    { label: "Case: WoTS 2026", path: "/werk/wots-2026-jaarbeurs-utrecht/" },
    { label: "Fotograaf inhuren: gids", path: "/fotograaf-videograaf-inhuren/" },
    { label: "Werken bij", path: "/werken-bij/" },
  ],
};

const en: typeof nl = {
  intro:
    "Photographer and videographer for corporate events, company parties, festivals, theme parks and other leisure. Based in Utrecht, working throughout the Netherlands.",
  services: "Services",
  follow: "Follow us",
  terms: "Terms and conditions",
  privacy: "Privacy",
  kvk: "Chamber of Commerce (KvK)",
  vat: "VAT ID",
  links: [
    { label: "How we work", path: "/werkwijze/" },
    { label: "About us and contact", path: "/over-en-contact/" },
    { label: "Service area", path: "/werkgebied/" },
    { label: "Event photographer Amsterdam", path: "/evenementen-fotograaf-videograaf-amsterdam/" },
    { label: "Event photographer Utrecht", path: "/evenementen-fotograaf-videograaf-utrecht/" },
    { label: "Case study: WoTS 2026", path: "/werk/wots-2026-jaarbeurs-utrecht/" },
    { label: "Guide: hiring a photographer", path: "/fotograaf-videograaf-inhuren/" },
    { label: "Work with us", path: "/werken-bij/" },
  ],
};

const text: Record<Locale, typeof nl> = { nl, en };

export function Footer({ locale }: { locale: Locale }) {
  const t = text[locale];

  return (
    <footer className="border-t border-white/10 bg-ink text-ink-foreground">
      <div className="container max-w-screen-2xl py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-5">
            <p className="display text-4xl md:text-5xl">Second Shot Media</p>
            <p className="max-w-sm text-ink-muted leading-relaxed">{t.intro}</p>
            <a
              href={OFFERTE_MAILTO}
              className="inline-block text-lg font-semibold underline decoration-primary decoration-2 underline-offset-8 hover:decoration-4"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="font-semibold">{t.services}</h2>
            <ul className="space-y-2 text-ink-muted">
              {[...getBranches(locale), ...getServicePages(locale)].map((branch) => (
                <li key={branch.slug}>
                  <Link href={branch.href} className="hover:text-ink-foreground">
                    {branch.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h2 className="font-semibold">Second Shot Media</h2>
            <ul className="space-y-2 text-ink-muted">
              {t.links.map((link) => (
                <li key={link.path}>
                  <Link href={localizePath(link.path, locale)} className="hover:text-ink-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h2 className="font-semibold">{t.follow}</h2>
            <ul className="space-y-2 text-ink-muted">
              <li>
                <a href={CONTACT_LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-ink-foreground">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={CONTACT_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-ink-foreground">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-ink-muted sm:flex-row sm:justify-between">
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Second Shot Media, Utrecht. {t.kvk} {KVK}. {t.vat} {BTW_ID}
          </p>
          <div className="flex gap-6">
            <Link href={localizePath("/privacy/", locale)} className="hover:text-ink-foreground">
              {t.privacy}
            </Link>
            <Link href={localizePath("/algemene-voorwaarden/", locale)} className="hover:text-ink-foreground">
              {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
