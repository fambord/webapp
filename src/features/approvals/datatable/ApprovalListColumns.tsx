import { AppTableFeatures } from "@/common/datatable/tableFeatures";
import { AscDescSortHeader } from "@/common/datatable/headers/AscDescSortHeader";
import { ColumnTitle } from "@/common/datatable/headers/ColumnTitle";
import { SearchInputHeader } from "@/common/datatable/headers/SearchInputHeader";
import { Checkbox } from "@/common/ui/fields/checkbox";
import { ApprovalStatusFilterButtons } from "@/features/approvals/datatable/ApprovalStatusFilterButtons";
import { ApprovalApproveCell } from "@/features/approvals/datatable/ApprovalApproveCell";
import { ApprovalPointsCell } from "@/features/approvals/datatable/ApprovalPointsCell";
import { ApprovalTaskCell } from "@/features/approvals/datatable/ApprovalTaskCell";
import { ApprovedAtCell } from "@/features/approvals/datatable/ApprovedAtCell";
import { BaseApprovalResponse } from "@/features/approvals/types";
import { UserAvatarWithName } from "@/features/user/components/UserAvatarWithName";
import { ColumnDef } from "@tanstack/react-table";
import { CalendarArrowDownIcon, CalendarArrowUpIcon } from "lucide-react";

export const approvalListColumns: ColumnDef<
  AppTableFeatures,
  BaseApprovalResponse
>[] = [
  {
    id: "select",
    meta: { className: "w-8" },
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all pending on this page"
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
      />
    ),
  },
  {
    accessorKey: "userId",
    filterFn: "equals",
    header: () => <ColumnTitle title="User" />,
    cell: ({ row }) => (
      <UserAvatarWithName
        url={row.original.userAvatarUrl}
        name={row.original.userFirstName}
      />
    ),
  },
  {
    accessorKey: "taskTitle",
    meta: { className: "w-full whitespace-normal" },
    header: ({ column }) => <SearchInputHeader title="Task" column={column} />,
    cell: ({ row }) => <ApprovalTaskCell approval={row.original} />,
  },
  {
    accessorKey: "taskDescription",
    header: ({ column }) => (
      <SearchInputHeader title="Description" column={column} />
    ),
    cell: ({ row }) => (
      <div
        className="max-w-lg truncate text-muted-foreground"
        title={row.original.taskDescription}
      >
        {row.original.taskDescription}
      </div>
    ),
  },
  {
    accessorKey: "approvalStatus",
    header: ({ column }) => <ApprovalStatusFilterButtons column={column} />,
    cell: ({ row }) => (
      <div className="text-center">{row.original.approvalStatus}</div>
    ),
  },
  {
    id: "approve",
    meta: { className: "w-10" },
    header: () => <span className="sr-only">Approve</span>,
    cell: ({ row }) => <ApprovalApproveCell approval={row.original} />,
  },
  {
    id: "approvedAt",
    accessorFn: (approval) =>
      new Date(approval.approvedAt ?? approval.completedAt).getTime(),
    header: ({ column }) => (
      <div className="flex text-left">
        <AscDescSortHeader
          column={column}
          ascIcon={CalendarArrowUpIcon}
          ascText="Oldest"
          descIcon={CalendarArrowDownIcon}
          descText="Newest"
        />
        <ColumnTitle title="Approved" />
      </div>
    ),
    cell: ({ row }) => <ApprovedAtCell approval={row.original} />,
  },
  {
    accessorKey: "pointsAwarded",
    header: () => <ColumnTitle title="Points" className="text-center" />,
    cell: ({ row }) => <ApprovalPointsCell approval={row.original} />,
  },
];
