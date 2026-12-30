import { SiteLayout } from "@/components/layout/SiteLayout";
import { buildSiteMetadata } from "@/lib/metadata-helpers";

export const metadata = buildSiteMetadata("nl");

export default function DutchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteLayout locale="nl">{children}</SiteLayout>;
}
