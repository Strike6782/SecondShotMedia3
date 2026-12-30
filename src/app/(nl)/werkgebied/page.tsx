import { ServiceAreaPage, serviceAreaMetadata } from "@/components/pages/ServiceAreaPage";

export const metadata = serviceAreaMetadata("nl");

export default function Page() {
  return <ServiceAreaPage locale="nl" />;
}
