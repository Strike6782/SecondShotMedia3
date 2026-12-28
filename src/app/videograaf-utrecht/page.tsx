import { BranchPage } from "@/components/pages/BranchPage";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getServicePage } from "@/lib/services";

const service = getServicePage("videograaf-utrecht");

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: "/og/zakelijke-evenementen.jpg",
});

export default function VideograafUtrechtPage() {
  return <BranchPage branch={service} />;
}
