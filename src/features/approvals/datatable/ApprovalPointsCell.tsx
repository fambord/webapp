import { Coin } from "@/common/ui/display/coin";
import { BaseApprovalResponse } from "@/features/approvals/types";

export const ApprovalPointsCell = ({
  approval,
}: {
  approval: BaseApprovalResponse;
}) => {
  const { approvalStatus, pointsAwarded, pointsPossible } = approval;

  if (approvalStatus === "APPROVED") {
    const bonus = (pointsAwarded ?? 0) - (pointsPossible ?? 0);
    return (
      <div className="flex flex-col items-center">
        <Coin value={pointsAwarded} />
        {bonus > 0 && (
          <div className="text-xs text-secondary">{`+${bonus} bonus`}</div>
        )}
      </div>
    );
  }

  const isPending = approvalStatus === "PENDING_APPROVAL";
  return (
    <div className="flex flex-col items-center">
      <Coin value={isPending ? pointsPossible : 0} className="opacity-50" />
      <div className="text-xs text-muted-foreground">
        {isPending ? "possible" : `of ${pointsPossible}`}
      </div>
    </div>
  );
};
