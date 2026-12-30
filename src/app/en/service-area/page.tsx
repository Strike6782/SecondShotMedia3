import { ServiceAreaPage, serviceAreaMetadata } from "@/components/pages/ServiceAreaPage";

export const metadata = serviceAreaMetadata("en");

export default function Page() {
  return <ServiceAreaPage locale="en" />;
}
