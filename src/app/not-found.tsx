import type { Metadata } from "next";
import { Hero } from "@/components/layout/Hero";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { branches } from "@/lib/branches";

export const metadata: Metadata = { title: "Pagina niet gevonden" };

export default function NotFound() {
  return (
    <>
      <Hero
        title="Deze pagina bestaat niet"
        subtitle="Misschien is hij verplaatst. Hieronder vindt u onze diensten, of ga terug naar de homepage."
        secondary={{ label: "Naar de homepage", href: "/" }}
      />
      <div className="container max-w-screen-2xl py-20 md:py-28">
        <RelatedLinks title="Onze diensten" links={branches.map((b) => ({ label: b.title, href: b.href }))} />
      </div>
    </>
  );
}
