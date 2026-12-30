import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "@/app/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StructuredData } from "@/components/seo/StructuredData";
import { getBranches } from "@/lib/branches";
import { localizePath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

// Archivo variable font (weight + width axes), self-hosted so builds do not depend on Google Fonts.
const archivo = localFont({
  src: "../../app/fonts/archivo-variable.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const staticNavItems: Record<Locale, { name: string; path: string }[]> = {
  nl: [
    { name: "Werkwijze", path: "/werkwijze/" },
    { name: "Over ons", path: "/over-en-contact/" },
  ],
  en: [
    { name: "How we work", path: "/werkwijze/" },
    { name: "About us", path: "/over-en-contact/" },
  ],
};

// The whole page frame. Each language has its own root layout that renders this, so <html lang> is right.
export function SiteLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const navItems = [
    ...getBranches(locale).map((branch) => ({ name: branch.navLabel, href: branch.href })),
    ...staticNavItems[locale].map((item) => ({ name: item.name, href: localizePath(item.path, locale) })),
  ];

  return (
    // suppressHydrationWarning: dev overlay and browser extensions may mutate <html>/<body> before hydration.
    <html lang={locale} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${archivo.variable} antialiased bg-background text-foreground flex flex-col min-h-screen`}
      >
        <a
          href="#inhoud"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:bg-background focus:px-4 focus:py-2"
        >
          {ui[locale].skipToContent}
        </a>
        <div className="mx-auto w-full max-w-[2560px] flex flex-col min-h-screen">
          <StructuredData locale={locale} />
          <Navbar locale={locale} items={navItems} />
          <main id="inhoud" className="flex-1">
            {children}
          </main>
          <Footer locale={locale} />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
