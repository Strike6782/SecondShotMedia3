import type { Metadata } from "next";
import { Hero } from "@/components/layout/Hero";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { RelatedLinks } from "@/components/seo/RelatedLinks";
import { getBranches } from "@/lib/branches";
import { buildSiteMetadata } from "@/lib/metadata-helpers";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  ...buildSiteMetadata("nl"),
  title: `Pagina niet gevonden | ${SITE_NAME}`,
};

// One page for every unknown URL, in both languages: Next.js cannot tell here which one the visitor uses.
export default function NotFound() {
  return (
    <SiteLayout locale="nl">
      <Hero
        locale="nl"
        title="Deze pagina bestaat niet"
        subtitle="Misschien is hij verplaatst. Hieronder vindt u onze diensten, of ga terug naar de homepage."
        secondary={{ label: "Naar de homepage", href: "/" }}
      />
      <div className="container max-w-screen-2xl space-y-20 py-20 md:py-28">
        <RelatedLinks
          title="Onze diensten"
          links={getBranches("nl").map((b) => ({ label: b.title, href: b.href }))}
        />
        <div lang="en">
          <RelatedLinks
            title="In English: this page does not exist"
            links={[
              { label: "Go to the English homepage", href: "/en/" },
              ...getBranches("en").map((b) => ({ label: b.title, href: b.href })),
            ]}
          />
        </div>
      </div>
    </SiteLayout>
  );
}
