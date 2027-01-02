import { ErrorCard } from "@/common/error/ErrorCard";
import { Button } from "@/common/ui/actions/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/common/ui/display/empty";
import { Spinner } from "@/common/ui/feedback/spinner";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/common/ui/surfaces/card";
import { ApprovalActionModal } from "@/features/approvals/components/ApprovalActionModal";
import { ApprovalSummaryCard } from "@/features/approvals/components/ApprovalSummaryCard";
import { useApprovalsByUser } from "@/features/approvals/hooks/useApprovalsByUser";
import { UserProfile } from "@/features/user/types";
import {
  CheckCheckIcon,
  ClipboardCheckIcon,
  PartyPopperIcon,
} from "lucide-react";
import { useState } from "react";

export const KidApprovalsCard = ({
  userProfile,
}: {
  userProfile: UserProfile;
}) => {
  const { approvalsByUser, isLoading, error } = useApprovalsByUser(
    userProfile.userId,
  );
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);

  if (error) return <ErrorCard message="Error getting user approval list." />;

  const approvals = approvalsByUser?.data ?? [];
  const totalPoints = approvals.reduce(
    (total, approval) => total + approval.pointsPossible,
    0,
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <ClipboardCheckIcon className="size-5 text-highlight" />
          Awaiting Approval
        </CardTitle>
        <CardDescription>
          {approvals.length} waiting for {totalPoints} points
        </CardDescription>
        <CardAction>
          <Button
            variant="primary"
            disabled={approvals.length === 0}
            onClick={() => setConfirmModalOpen(true)}
          >
            <CheckCheckIcon />
            Approve All
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Spinner />
        ) : approvals.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia>
                <PartyPopperIcon className="size-48 text-highlight" />
              </EmptyMedia>
              <EmptyTitle>Done!</EmptyTitle>
              <EmptyDescription>
                {userProfile.firstName} has no tasks that are awaiting approval!
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mx-auto">
            {approvals.map((approval) => (
              <ApprovalSummaryCard
                key={approval.approvalId}
                approval={approval}
              />
            ))}
          </div>
        )}
      </CardContent>

      <ApprovalActionModal
        isOpen={isConfirmModalOpen}
        onOpenChange={setConfirmModalOpen}
        actionType="approve"
        approvals={approvals}
      />
    </Card>
  );
};
