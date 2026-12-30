import { CareersPage, careersMetadata } from "@/components/pages/CareersPage";

export const metadata = careersMetadata("en");

export default function Page() {
  return <CareersPage locale="en" />;
}
