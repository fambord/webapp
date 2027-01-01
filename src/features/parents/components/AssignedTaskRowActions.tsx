import { Button } from "@/common/ui/actions/button";
import { ActionModal } from "@/common/ui/overlay/ActionModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/common/ui/overlay/dropdown-menu";
import { useTaskMutations } from "@/features/tasks/hooks/useTaskMutations";
import { AssignedTask } from "@/features/tasks/types";
import { MoreHorizontalIcon, UserMinusIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface AssignedTaskRowActionsProps {
  task: AssignedTask;
  userId: string;
}

export const AssignedTaskRowActions = ({
  task,
  userId,
}: AssignedTaskRowActionsProps) => {
  const [isUnassignModalOpen, setUnassignModalOpen] = useState(false);
  const { unassignUserFromTaskMutation } = useTaskMutations();

  const handleConfirmUnassign = () => {
    setUnassignModalOpen(false);
    unassignUserFromTaskMutation.mutate(
      { taskId: task.taskId, userId },
      {
        onSuccess: () => toast.success(`Unassigned "${task.title}"`),
        onError: () => toast.error(`Could not unassign "${task.title}"`),
      },
    );
  };

  return (
    <div className="flex items-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="h-8 w-8 p-0"
            disabled={unassignUserFromTaskMutation.isPending}
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontalIcon className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setUnassignModalOpen(true)}>
            <UserMinusIcon className="mr-2 h-4 w-4" />
            Unassign
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ActionModal
        open={isUnassignModalOpen}
        onOpenChange={setUnassignModalOpen}
        title={`Unassign ${task.title}?`}
        description="Any pending approval for this task will be rejected."
        onConfirm={handleConfirmUnassign}
        onCancel={() => setUnassignModalOpen(false)}
      />
    </div>
  );
};
