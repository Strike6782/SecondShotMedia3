import { WotsPage, wotsMetadata } from "@/components/pages/WotsPage";

export const metadata = wotsMetadata("nl");

export default function Page() {
  return <WotsPage locale="nl" />;
}
