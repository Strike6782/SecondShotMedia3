import { WorkflowPage, workflowMetadata } from "@/components/pages/WorkflowPage";

export const metadata = workflowMetadata("en");

export default function Page() {
  return <WorkflowPage locale="en" />;
}
