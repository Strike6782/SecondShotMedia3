import { CareersPage, careersMetadata } from "@/components/pages/CareersPage";

export const metadata = careersMetadata("nl");

export default function Page() {
  return <CareersPage locale="nl" />;
}
