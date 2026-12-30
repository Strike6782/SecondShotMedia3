import { AboutPage, aboutMetadata } from "@/components/pages/AboutPage";

export const metadata = aboutMetadata("nl");

export default function Page() {
  return <AboutPage locale="nl" />;
}
