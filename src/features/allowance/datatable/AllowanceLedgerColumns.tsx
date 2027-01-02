import { AscDescSortHeader } from "@/common/datatable/headers/AscDescSortHeader";
import { ColumnTitle } from "@/common/datatable/headers/ColumnTitle";
import { AppTableFeatures } from "@/common/datatable/tableFeatures";
import { formatCents } from "@/common/utils/formatCents";
import { formatDate } from "@/common/utils/formatDate";
import { timeAgo } from "@/common/utils/timeAgo";
import { AllowanceLedgerEntry } from "@/features/allowance/types";
import { UserAvatarWithName } from "@/features/user/components/UserAvatarWithName";
import { ColumnDef } from "@tanstack/react-table";
import { CalendarArrowDownIcon, CalendarArrowUpIcon } from "lucide-react";

const numberCell = (value: number) => (
  <div className="text-center">{value}</div>
);

export const allowanceLedgerColumns: ColumnDef<
  AppTableFeatures,
  AllowanceLedgerEntry
>[] = [
  {
    accessorKey: "userId",
    header: () => <ColumnTitle title="User" />,
    cell: ({ row }) => (
      <UserAvatarWithName
        url={row.original.userAvatarUrl}
        name={row.original.userFirstName}
      />
    ),
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <div className="flex text-left">
        <AscDescSortHeader
          column={column}
          ascIcon={CalendarArrowUpIcon}
          ascText="Oldest"
          descIcon={CalendarArrowDownIcon}
          descText="Newest"
        />
        <ColumnTitle title="Date" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div>{formatDate(row.original.createdAt)}</div>
        <div className="text-xs text-muted-foreground">
          {timeAgo(row.original.createdAt)}
        </div>
      </div>
    ),
  },
  {
    accessorKey: "pointsBefore",
    header: () => <ColumnTitle title="Points Before" className="text-center" />,
    cell: ({ row }) => numberCell(row.original.pointsBefore),
  },
  {
    accessorKey: "pointsConverted",
    header: () => <ColumnTitle title="Converted" className="text-center" />,
    cell: ({ row }) => numberCell(row.original.pointsConverted),
  },
  {
    accessorKey: "pointsAfter",
    header: () => <ColumnTitle title="Points After" className="text-center" />,
    cell: ({ row }) => numberCell(row.original.pointsAfter),
  },
  {
    accessorKey: "ratePointsPerDollar",
    header: () => <ColumnTitle title="Rate (pts/$)" className="text-center" />,
    cell: ({ row }) => numberCell(row.original.ratePointsPerDollar),
  },
  {
    accessorKey: "amountCents",
    header: () => <ColumnTitle title="Amount" className="text-right" />,
    cell: ({ row }) => (
      <div className="text-right font-medium">
        {formatCents(row.original.amountCents)}
      </div>
    ),
  },
];
