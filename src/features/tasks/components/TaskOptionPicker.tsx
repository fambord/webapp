import { ToggleGroup, ToggleGroupItem } from "@/common/ui/fields/toggle-group";
import { cn } from "@/common/utils/classNames";
import { enumToArray } from "@/common/utils/enumToArray";
import {
  badgeIconVariants,
  badgeShellVariants,
  optionTileClassName,
} from "@/features/tasks/components/task-badge-variants";
import { type LucideIcon } from "lucide-react";

interface TaskOptionPickerProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  enumType: Record<string, T>;
  icons: Record<T, LucideIcon>;
  className?: string;
}

export const TaskOptionPicker = <T extends string>({
  value,
  onChange,
  enumType,
  icons,
  className,
}: TaskOptionPickerProps<T>) => (
  <ToggleGroup
    type="single"
    value={value}
    onValueChange={(newValue) => newValue && onChange(newValue as T)}
    className={cn("grid w-full gap-1", className)}
  >
    {enumToArray(enumType).map((option) => {
      const Icon: LucideIcon = icons[option.value as T];
      return (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          aria-label={option.label}
          className={optionTileClassName}
        >
          <span
            className={cn(
              badgeShellVariants({ size: "sm" }),
              "bg-muted border-muted-foreground/30 group-data-[state=on]:bg-highlight/60 group-data-[state=on]:border-highlight/80",
            )}
          >
            <Icon
              className={cn(
                badgeIconVariants({ size: "xs" }),
                "text-muted-foreground group-data-[state=on]:text-highlight-foreground",
              )}
            />
          </span>
          <span className="text-xs">{option.label}</span>
        </ToggleGroupItem>
      );
    })}
  </ToggleGroup>
);
