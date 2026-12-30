import { BranchPage } from "@/components/pages/BranchPage";
import { buildPageMetadata } from "@/lib/metadata-helpers";
import { getServicePage } from "@/lib/services";

const service = getServicePage("beurs-en-congresfotograaf", "nl");

export const metadata = buildPageMetadata({
  locale: "nl",
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.ogImage,
});

export default function BeursEnCongresfotograafPage() {
  return <BranchPage locale="nl" branch={service} />;
}
