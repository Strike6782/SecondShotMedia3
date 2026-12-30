import { PrivacyPage, privacyMetadata } from "@/components/pages/PrivacyPage";

export const metadata = privacyMetadata("nl");

export default function Page() {
  return <PrivacyPage locale="nl" />;
}
