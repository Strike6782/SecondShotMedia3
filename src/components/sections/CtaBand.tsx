import Link from "next/link";
import { Button } from "@/components/ui/button";
import { localizePath, type Locale } from "@/lib/i18n";
import { CONTACT_FORM_HREF } from "@/lib/site";
import { ui } from "@/lib/ui";

const text: Record<Locale, { title: string; body: string }> = {
  nl: {
    title: "Vertel ons over uw event.",
    body: "Stuur datum, locatie, tijden en waar u de beelden voor wilt gebruiken. Ivan neemt persoonlijk contact met u op en kijkt met u mee wat u nodig heeft.",
  },
  en: {
    title: "Tell us about your event.",
    body: "Send us the date, location, times and what you want to use the images for. Ivan will contact you personally and help you work out what you need.",
  },
};

type CtaBandProps = {
  locale: Locale;
  title?: string;
  showWorkflowLink?: boolean;
};

// Closing call to action: what to send, and who answers.
export function CtaBand({ locale, title = text[locale].title, showWorkflowLink = true }: CtaBandProps) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container max-w-screen-2xl py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <h2 className="display text-5xl sm:text-6xl lg:text-7xl md:col-span-7">{title}</h2>
          <div className="space-y-6 md:col-span-5">
            <p className="text-lg leading-relaxed text-ink-muted">{text[locale].body}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild>
                <Link href={localizePath(CONTACT_FORM_HREF, locale)}>{ui[locale].requestProposal}</Link>
              </Button>
              {showWorkflowLink && (
                <Button size="lg" variant="outlineOnDark" asChild>
                  <Link href={localizePath("/werkwijze/", locale)}>{ui[locale].howWeWork}</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
