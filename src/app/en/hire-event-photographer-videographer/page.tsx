import { HiringGuidePage, hiringGuideMetadata } from "@/components/pages/HiringGuidePage";

export const metadata = hiringGuideMetadata("en");

export default function Page() {
  return <HiringGuidePage locale="en" />;
}
