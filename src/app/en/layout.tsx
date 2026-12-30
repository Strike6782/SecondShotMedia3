import { SiteLayout } from "@/components/layout/SiteLayout";
import { buildSiteMetadata } from "@/lib/metadata-helpers";

export const metadata = buildSiteMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
