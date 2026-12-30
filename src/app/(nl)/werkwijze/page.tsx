import { WorkflowPage, workflowMetadata } from "@/components/pages/WorkflowPage";

export const metadata = workflowMetadata("nl");

export default function Page() {
  return <WorkflowPage locale="nl" />;
}
