import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/common/ui/feedback/tooltip";
import { cn } from "@/common/utils/classNames";
import {
  badgeIconVariants,
  badgeShellVariants,
} from "@/features/tasks/components/task-badge-variants";
import { taskCategoryIcons } from "@/features/tasks/components/task-icons";
import { TaskCategory } from "@/features/tasks/types";
import { type VariantProps } from "class-variance-authority";

interface TaskCategoryBadgeProps extends VariantProps<
  typeof badgeShellVariants
> {
  category: TaskCategory;
  className?: string;
}

export function TaskCategoryBadge({
  category,
  className,
  size,
}: TaskCategoryBadgeProps) {
  const Icon =
    taskCategoryIcons[category] ?? taskCategoryIcons[TaskCategory.Other];

  return (
    <Tooltip>
      <TooltipTrigger>
        <div className={cn(badgeShellVariants({ size }), className)}>
          <Icon className={badgeIconVariants({ size })} />
        </div>
      </TooltipTrigger>
      <TooltipContent>{category}</TooltipContent>
    </Tooltip>
  );
}
