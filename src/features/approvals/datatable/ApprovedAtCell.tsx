import { cn } from "@/common/utils/classNames";
import { formatDate } from "@/common/utils/formatDate";
import { timeAgo } from "@/common/utils/timeAgo";
import { BaseApprovalResponse } from "@/features/approvals/types";

export const ApprovedAtCell = ({
  approval,
}: {
  approval: BaseApprovalResponse;
}) => {
  if (approval.approvedAt) {
    return (
      <div className="flex flex-col">
        <div>{formatDate(approval.approvedAt)}</div>
        <div className="text-xs text-muted-foreground">
          {timeAgo(approval.approvedAt)}
        </div>
      </div>
    );
  }

  const isPending = approval.approvalStatus === "PENDING_APPROVAL";
  return (
    <div className="flex flex-col">
      <div
        className={cn(
          "font-medium",
          isPending ? "text-warning" : "text-muted-foreground",
        )}
      >
        {isPending ? "Awaiting approval" : "Not approved"}
      </div>
      {approval.completedAt && (
        <div className="text-xs text-muted-foreground">
          {`Completed ${timeAgo(approval.completedAt)}`}
        </div>
      )}
    </div>
  );
};
