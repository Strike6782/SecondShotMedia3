import { BranchPage } from "@/components/pages/BranchPage";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getServicePage } from "@/lib/services";

const service = getServicePage("beurs-en-congresfotograaf");

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: "/og/zakelijke-evenementen.jpg",
});

export default function BeursEnCongresfotograafPage() {
  return <BranchPage branch={service} />;
}
