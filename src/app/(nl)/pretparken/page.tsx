import { BranchPage } from "@/components/pages/BranchPage";
import { getBranchBySlug } from "@/lib/branches";
import { buildPageMetadata } from "@/lib/metadata-helpers";

const branch = getBranchBySlug("pretparken", "nl")!;

export const metadata = buildPageMetadata({
  locale: "nl",
  title: branch.seoTitle,
  description: branch.seoDescription,
  path: branch.href,
  image: `/og/${branch.slug}.jpg`,
});

export default function PretparkenPage() {
  return <BranchPage locale="nl" branch={branch} />;
}
