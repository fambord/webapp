import { Coin } from "@/common/ui/display/coin";
import { CustomLink } from "@/common/ui/navigation/custom-link";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/common/ui/overlay/popover";
import { BaseApprovalResponse } from "@/features/approvals/types";
import { TaskCategoryBadge } from "@/features/tasks/components/TaskCategoryBadge";
import { TaskFrequencyBadge } from "@/features/tasks/components/TaskFrequencyBadge";
import { ArrowRightIcon } from "lucide-react";

export const ApprovalTaskCell = ({
  approval,
}: {
  approval: BaseApprovalResponse;
}) => (
  <Popover>
    <PopoverTrigger asChild>
      <button
        type="button"
        className="min-w-40 cursor-pointer px-2 text-left text-lg wrap-break-word hover:tracking-wide hover:text-highlight"
      >
        {approval.taskTitle}
      </button>
    </PopoverTrigger>
    <PopoverContent className="w-80 space-y-3" side="bottom" align="start">
      <div className="text-base font-semibold wrap-break-word">
        {approval.taskTitle}
      </div>
      <div className="flex items-center gap-2">
        <TaskCategoryBadge size="xs" category={approval.taskCategory} />
        {approval.taskFrequency && (
          <TaskFrequencyBadge size="xs" frequency={approval.taskFrequency} />
        )}
        <Coin value={approval.taskPointValue} className="h-8 w-8 text-xs" />
        <span className="text-sm text-muted-foreground">points per task</span>
      </div>
      <p className="text-sm whitespace-pre-wrap wrap-break-word text-muted-foreground">
        {approval.taskDescription || "No description"}
      </p>
      {approval.taskSequenceNumber && (
        <CustomLink
          to={`/parents/tasks/${approval.taskSequenceNumber}`}
          inline
          className="inline-flex items-center gap-1 text-sm"
        >
          Open task
          <ArrowRightIcon className="size-4" />
        </CustomLink>
      )}
    </PopoverContent>
  </Popover>
);
