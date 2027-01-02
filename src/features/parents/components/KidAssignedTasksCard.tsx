import { AppTableFeatures } from "@/common/datatable/tableFeatures";
import { DataTableCore } from "@/common/datatable/DataTableCore";
import { ColumnTitle } from "@/common/datatable/headers/ColumnTitle";
import { Coin } from "@/common/ui/display/coin";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/common/ui/display/empty";
import { ErrorCard } from "@/common/error/ErrorCard";
import { Button } from "@/common/ui/actions/button";
import { Spinner } from "@/common/ui/feedback/spinner";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/common/ui/surfaces/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/common/ui/feedback/tooltip";
import { cn } from "@/common/utils/classNames";
import { formatDate } from "@/common/utils/formatDate";
import { timeAgo } from "@/common/utils/timeAgo";
import { AssignedTaskRowActions } from "@/features/parents/components/AssignedTaskRowActions";
import { TaskCategoryBadge } from "@/features/tasks/components/TaskCategoryBadge";
import { TaskAssignmentModal } from "@/features/tasks/components/TaskAssignmentModal";
import { TaskFrequencyBadge } from "@/features/tasks/components/TaskFrequencyBadge";
import { useAssignedTasksByUser } from "@/features/tasks/hooks/useAssignedTasksByUser";
import { AssignedTask, TaskFrequency } from "@/features/tasks/types";
import { ColumnDef } from "@tanstack/react-table";
import { UserProfile } from "@/features/user/types";
import {
  AlertCircleIcon,
  ListChecksIcon,
  PlusIcon,
  SparklesIcon,
  StickyNoteIcon,
} from "lucide-react";
import { useMemo, useState } from "react";

const DAY_MS = 24 * 60 * 60 * 1000;

const overdueAfterMs: Partial<Record<TaskFrequency, number>> = {
  [TaskFrequency.Daily]: DAY_MS,
  [TaskFrequency.Weekly]: 7 * DAY_MS,
  [TaskFrequency.Monthly]: 31 * DAY_MS,
};

const isOverdue = ({ frequency, assignedAt }: AssignedTask) => {
  const limit = overdueAfterMs[frequency];
  return (
    limit !== undefined && Date.now() - new Date(assignedAt).getTime() > limit
  );
};

const getAssignedTasksColumns = (
  userId: string,
): ColumnDef<AppTableFeatures, AssignedTask>[] => [
  {
    id: "actions",
    cell: ({ row }) => (
      <AssignedTaskRowActions task={row.original} userId={userId} />
    ),
  },
  {
    accessorKey: "frequency",
    header: () => <ColumnTitle title="Repeat" />,
    cell: ({ row }) => (
      <TaskFrequencyBadge size="sm" frequency={row.original.frequency} />
    ),
  },
  {
    accessorKey: "category",
    header: () => <ColumnTitle title="Type" />,
    cell: ({ row }) => (
      <TaskCategoryBadge size="sm" category={row.original.category} />
    ),
  },
  {
    accessorKey: "pointValue",
    header: () => <ColumnTitle title="Points" className="text-center" />,
    cell: ({ row }) => (
      <div className="flex justify-center">
        <Coin value={row.original.pointValue} className="h-8 w-8 text-sm" />
      </div>
    ),
  },
  {
    accessorKey: "title",
    header: () => <ColumnTitle title="Task" />,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div className="flex items-center gap-1">
          <span className="font-medium">{row.original.title}</span>
          {row.original.note && (
            <Tooltip>
              <TooltipTrigger asChild>
                <StickyNoteIcon className="size-4 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent>{row.original.note}</TooltipContent>
            </Tooltip>
          )}
        </div>
        {row.original.description && (
          <span className="text-xs text-muted-foreground line-clamp-1">
            {row.original.description}
          </span>
        )}
      </div>
    ),
  },
  {
    id: "assignedAt",
    accessorFn: (row) => new Date(row.assignedAt).getTime(),
    header: () => <ColumnTitle title="Waiting" />,
    cell: ({ row }) => {
      const overdue = isOverdue(row.original);
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={cn(
                "flex w-fit items-center gap-1",
                overdue && "text-destructive font-medium",
              )}
            >
              {overdue && <AlertCircleIcon className="size-4" />}
              <span>{timeAgo(row.original.assignedAt)}</span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            {overdue ? "Overdue · " : ""}
            {formatDate(row.original.assignedAt)}
          </TooltipContent>
        </Tooltip>
      );
    },
  },
];

const initialState = {
  sorting: [{ id: "assignedAt", desc: false }],
};

export const KidAssignedTasksCard = ({
  userProfile,
}: {
  userProfile: UserProfile;
}) => {
  const { userId } = userProfile;
  const { assignedTasks, isLoading, isError } = useAssignedTasksByUser(userId);
  const [isAssignmentModalOpen, setAssignmentModalOpen] = useState(false);
  const columns = useMemo(() => getAssignedTasksColumns(userId), [userId]);

  if (isError) return <ErrorCard message="Error getting assigned tasks." />;

  const overdueCount = assignedTasks.filter(isOverdue).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <ListChecksIcon className="size-5 text-highlight" />
          Assigned Tasks
        </CardTitle>
        <CardDescription>
          {assignedTasks.length} open
          {overdueCount > 0 && (
            <span className="text-destructive"> · {overdueCount} overdue</span>
          )}
        </CardDescription>
        <CardAction>
          <Button
            variant="primary"
            onClick={() => setAssignmentModalOpen(true)}
          >
            <PlusIcon />
            Assign a task
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Spinner />
        ) : assignedTasks.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia>
                <SparklesIcon className="size-48 text-highlight" />
              </EmptyMedia>
              <EmptyTitle>All caught up!</EmptyTitle>
              <EmptyDescription>
                {userProfile.firstName} has no open tasks right now.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <DataTableCore
            columns={columns}
            data={assignedTasks}
            showPagination={false}
            showColumnVisibility={false}
            headerClassName="bg-transparent"
            initialState={initialState}
          />
        )}
      </CardContent>

      <TaskAssignmentModal
        isOpen={isAssignmentModalOpen}
        onOpenChange={setAssignmentModalOpen}
        userId={userId}
        username={userProfile.username}
      />
    </Card>
  );
};
