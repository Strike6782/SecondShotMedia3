import { WotsPage, wotsMetadata } from "@/components/pages/WotsPage";

export const metadata = wotsMetadata("en");

export default function Page() {
  return <WotsPage locale="en" />;
}
