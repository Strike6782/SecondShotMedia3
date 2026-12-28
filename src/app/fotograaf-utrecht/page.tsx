import { BranchPage } from "@/components/pages/BranchPage";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getServicePage } from "@/lib/services";

const service = getServicePage("fotograaf-utrecht");

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: "/og/zakelijke-evenementen.jpg",
});

export default function FotograafUtrechtPage() {
  return <BranchPage branch={service} />;
}
