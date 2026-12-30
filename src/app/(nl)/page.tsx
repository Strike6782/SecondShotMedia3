import { HomePage, homeMetadata } from "@/components/pages/HomePage";

export const metadata = homeMetadata("nl");

export default function Page() {
  return <HomePage locale="nl" />;
}
