import { BranchPage } from "@/components/pages/BranchPage";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getServicePage } from "@/lib/services";

const service = getServicePage("aftermovie-laten-maken");

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: "/og/festivals.jpg",
});

export default function AftermoviePage() {
  return <BranchPage branch={service} />;
}
