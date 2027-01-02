import { DataTableCore } from "@/common/datatable/DataTableCore";
import { Button } from "@/common/ui/actions/button";
import { Card } from "@/common/ui/surfaces/card";
import { approvalListColumns } from "@/features/approvals/datatable/ApprovalListColumns";
import { useApprovalsQuery } from "@/features/approvals/hooks/useApprovalsQuery";
import { useUserProfile } from "@/features/user/hooks/useUserProfile";
import { Link } from "@tanstack/react-router";
import { XIcon } from "lucide-react";

const KidHistoryFilter = ({ userId }: { userId: string }) => {
  const { userProfile } = useUserProfile(userId);
  return (
    <div className="flex items-center gap-2 text-sm">
      <span>
        {userProfile ? `${userProfile.firstName}'s history` : "History"}
      </span>
      <Button variant="ghost" size="sm" asChild>
        <Link to="/parents/approvals">
          <XIcon className="h-4 w-4" />
          Show all
        </Link>
      </Button>
    </div>
  );
};

export const ApprovalListDatatable = ({ userId }: { userId?: string }) => {
  const { approvals } = useApprovalsQuery();

  const initialState = {
    pagination: {
      pageIndex: 0,
      pageSize: 20,
    },
    sorting: [
      {
        id: "approvedAt",
        desc: true,
      },
    ],
    columnFilters: userId
      ? [{ id: "userId", value: userId }]
      : [{ id: "approvalStatus", value: "PENDING_APPROVAL" }],
  };

  return (
    <Card className="p-2">
      <DataTableCore
        key={userId ?? "all"}
        columns={approvalListColumns}
        data={approvals?.data || []}
        initialState={initialState}
        options={userId && <KidHistoryFilter userId={userId} />}
      />
    </Card>
  );
};
