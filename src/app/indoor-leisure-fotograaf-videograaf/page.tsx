import { BranchPage } from "@/components/pages/BranchPage";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getServicePage } from "@/lib/services";

const service = getServicePage("indoor-leisure-fotograaf-videograaf");

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: "/og/pretparken.jpg",
});

export default function IndoorLeisurePage() {
  return <BranchPage branch={service} />;
}
