"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { localizePath, type Locale } from "@/lib/i18n";
import { CONTACT_FORM_HREF } from "@/lib/site";
import { ui } from "@/lib/ui";

type NavbarProps = {
  locale: Locale;
  items: { name: string; href: string }[];
};

export function Navbar({ locale, items: navItems }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const t = ui[locale];
  const contactHref = localizePath(CONTACT_FORM_HREF, locale);

  const isActive = (href: string) => pathname === href || pathname === href.slice(0, -1);

  // A repeated click on the contact page keeps the same URL, so Next.js would not scroll again.
  const handleRequestClick = () => {
    setIsOpen(false);
    requestAnimationFrame(() => document.getElementById("contact")?.scrollIntoView());
  };

  return (
    <nav className="sticky top-0 z-[9999] w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between gap-4 xl:gap-6">
        <Link href={localizePath("/", locale)} className="flex shrink-0 items-center" aria-label={t.logoLabel}>
          <Image
            src="/images/logo-wordmark.png"
            alt=""
            width={409}
            height={185}
            priority
            className="h-9 w-auto dark:hidden"
          />
          <span className="heading hidden text-xl dark:inline">Second Shot Media</span>
        </Link>

        <div className="ml-auto hidden lg:flex lg:items-center lg:gap-x-5 xl:gap-x-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "text-[15px] font-medium transition-colors hover:text-foreground",
                isActive(item.href)
                  ? "text-foreground underline decoration-primary decoration-2 underline-offset-[10px]"
                  : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Button size="sm" asChild>
            <Link href={contactHref} onClick={handleRequestClick}>
              {t.requestProposal}
            </Link>
          </Button>
        </div>

        <LanguageSwitch locale={locale} className="ml-auto lg:ml-0" />

        <button
          className="lg:hidden -mr-2 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? t.menuClose : t.menuOpen}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container flex flex-col py-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "heading border-b border-border py-3 text-2xl last:border-b-0",
                  isActive(item.href) ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Button className="mt-4 mb-2" size="lg" asChild>
              <Link href={contactHref} onClick={handleRequestClick}>
                {t.requestProposal}
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
