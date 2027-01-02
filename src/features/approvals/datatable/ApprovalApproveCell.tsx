import { Button } from "@/common/ui/actions/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/common/ui/feedback/tooltip";
import { ApprovalActionModal } from "@/features/approvals/components/ApprovalActionModal";
import { BaseApprovalResponse } from "@/features/approvals/types";
import { CheckIcon } from "lucide-react";
import { useState } from "react";

export const ApprovalApproveCell = ({
  approval,
}: {
  approval: BaseApprovalResponse;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (approval.approvalStatus !== "PENDING_APPROVAL") return null;

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 rounded-full border border-border text-muted-foreground group-hover/row:border-secondary group-hover/row:bg-secondary/15 group-hover/row:text-secondary focus-visible:text-secondary"
            aria-label={`Approve ${approval.taskTitle}`}
            onClick={() => setIsModalOpen(true)}
          >
            <CheckIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Approve</TooltipContent>
      </Tooltip>
      {isModalOpen && (
        <ApprovalActionModal
          isOpen={isModalOpen}
          onOpenChange={setIsModalOpen}
          actionType="approve"
          approvals={approval}
        />
      )}
    </>
  );
};
