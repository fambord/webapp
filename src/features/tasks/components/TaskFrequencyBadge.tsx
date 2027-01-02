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
import { taskFrequencyIcons } from "@/features/tasks/components/task-icons";
import { TaskFrequency } from "@/features/tasks/types";
import { type VariantProps } from "class-variance-authority";

interface TaskFrequencyBadgeProps extends VariantProps<
  typeof badgeShellVariants
> {
  frequency: TaskFrequency;
  className?: string;
}

export function TaskFrequencyBadge({
  frequency,
  className,
  size,
}: TaskFrequencyBadgeProps) {
  const Icon = taskFrequencyIcons[frequency];

  return (
    <Tooltip>
      <TooltipTrigger>
        <div className={cn(badgeShellVariants({ size }), className)}>
          {Icon && <Icon className={badgeIconVariants({ size })} />}
        </div>
      </TooltipTrigger>
      <TooltipContent>{frequency}</TooltipContent>
    </Tooltip>
  );
}
