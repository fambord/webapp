import { LabeledValue } from "@/common/ui/data/labeled-value";
import { Coin } from "@/common/ui/display/coin";
import { Textarea } from "@/common/ui/fields/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/common/ui/fields/toggle-group";
import { ActionModal } from "@/common/ui/overlay/ActionModal";
import { useApprovalMutations } from "@/features/approvals/hooks/useApprovalMutations";
import { BaseApprovalResponse } from "@/features/approvals/types";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useState } from "react";
import { toast } from "sonner";

const BONUS_PRESETS = [10, 25, 50, 100];

interface ApprovalActionModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  actionType: "approve" | "reject";
  approvals: BaseApprovalResponse | BaseApprovalResponse[];
  onComplete?: () => void;
  defaultNote?: string;
}

export const ApprovalActionModal = ({
  isOpen,
  onOpenChange,
  actionType,
  approvals,
  onComplete,
  defaultNote = "",
}: ApprovalActionModalProps) => {
  const { user } = useAuth();
  const { approveTaskAsync, rejectTaskAsync } = useApprovalMutations();
  const [note, setNote] = useState(defaultNote);
  const [bonusPoints, setBonusPoints] = useState<number | undefined>(undefined);

  const isBulkAction = Array.isArray(approvals);
  const approvalsCount = isBulkAction ? approvals.length : 1;

  const handleConfirmAction = async () => {
    if (!user?.id) return false;

    const mutateAsync =
      actionType === "approve" ? approveTaskAsync : rejectTaskAsync;
    const verb = actionType === "approve" ? "approved" : "rejected";

    if (isBulkAction) {
      const bonusBase = Math.floor((bonusPoints ?? 0) / approvalsCount);
      const bonusRemainder = (bonusPoints ?? 0) % approvalsCount;
      const results = await Promise.allSettled(
        approvals.map((approval, index) =>
          mutateAsync({
            approvalId: approval.approvalId,
            parentId: user.id,
            bonusPoints:
              bonusBase + (index < bonusRemainder ? 1 : 0) || undefined,
            note,
          }),
        ),
      );

      const failed = results.filter((r) => r.status === "rejected").length;
      const succeeded = approvalsCount - failed;
      if (failed > 0) {
        toast.error(
          `${failed} of ${approvalsCount} tasks could not be ${verb}.`,
        );
      }
      if (succeeded === 0) {
        throw new Error(`No tasks were ${verb}`);
      }
      toast.success(
        `${verb[0].toUpperCase()}${verb.slice(1)} ${succeeded} of ${approvalsCount} tasks!`,
      );
    } else {
      // Single approval
      await mutateAsync({
        approvalId: approvals.approvalId,
        parentId: user.id,
        bonusPoints,
        note,
      });
      toast.success(
        actionType === "approve" ? "Task approved!" : "Task rejected!",
      );
    }

    setNote("");
    setBonusPoints(undefined);
    if (onComplete) onComplete();
  };

  const handleCancelAction = () => {
    setNote("");
    setBonusPoints(undefined);
    onOpenChange(false);
  };

  // Calculate total base points for bulk approvals
  const totalBasePoints = Array.isArray(approvals)
    ? approvals.reduce(
        (sum, approval) => sum + (approval.pointsPossible || 0),
        0,
      )
    : approvals.pointsPossible;

  return (
    <ActionModal
      open={isOpen}
      onOpenChange={onOpenChange}
      title={
        actionType === "approve"
          ? isBulkAction
            ? `Approve ${approvalsCount} Tasks?`
            : `Approve ${approvals.taskTitle}?`
          : "Reject Task?"
      }
      onConfirm={handleConfirmAction}
      onCancel={handleCancelAction}
    >
      {/* Task Summary Section */}
      {actionType === "approve" && (
        <div className="space-y-4">
          <LabeledValue
            title="Base Points"
            value={<Coin value={totalBasePoints} />}
          />
          <LabeledValue
            title="Bonus Points"
            value={
              <ToggleGroup
                type="single"
                variant="outline"
                aria-label="Bonus points"
                value={bonusPoints ? String(bonusPoints) : ""}
                onValueChange={(value) =>
                  setBonusPoints(value ? Number(value) : undefined)
                }
              >
                {BONUS_PRESETS.map((preset) => (
                  <ToggleGroupItem
                    key={preset}
                    value={String(preset)}
                    aria-label={`${preset} bonus points`}
                    className="px-3"
                  >
                    {`+${preset}`}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            }
          />
          {isBulkAction && (bonusPoints ?? 0) > 0 && (
            <p className="-mt-2 text-right text-xs text-muted-foreground">
              {`Split across ${approvalsCount} tasks`}
            </p>
          )}
          <LabeledValue
            title="Points Awarded"
            value={<Coin value={totalBasePoints + (bonusPoints || 0)} />}
          />
        </div>
      )}

      {/* Note Section */}
      <Textarea
        placeholder="Add a note (optional)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full min-h-20 my-4"
        maxLength={300}
      />
    </ActionModal>
  );
};
