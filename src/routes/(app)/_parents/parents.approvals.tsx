import { PageContainer } from "@/common/layout/PageContainer";
import { ApprovalListDatatable } from "@/features/approvals/datatable/ApprovalListDatatable";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

export const Route = createFileRoute("/(app)/_parents/parents/approvals")({
  validateSearch: z.object({
    kid: z.string().optional().catch(undefined),
  }),
  component: ParentsApprovalsPage,
});

function ParentsApprovalsPage() {
  const { kid } = Route.useSearch();
  return (
    <PageContainer
      title="Parents | Approvals"
      description="Manage the overall task list and assginments."
    >
      <ApprovalListDatatable userId={kid} />
    </PageContainer>
  );
}
