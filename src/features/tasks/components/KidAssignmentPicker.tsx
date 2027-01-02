import { Button } from "@/common/ui/actions/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/common/ui/display/avatar";
import { ToggleGroup, ToggleGroupItem } from "@/common/ui/fields/toggle-group";
import { cn } from "@/common/utils/classNames";
import { firstInitial } from "@/common/utils/firstInitial";
import { useKidManager } from "@/features/parents/hooks/useKidManager";
import { optionTileClassName } from "@/features/tasks/components/task-badge-variants";

interface KidAssignmentPickerProps {
  value: string[];
  onChange: (userIds: string[]) => void;
}

export const KidAssignmentPicker = ({
  value,
  onChange,
}: KidAssignmentPickerProps) => {
  const { kidProfiles, isLoadingIds } = useKidManager();

  if (isLoadingIds) {
    return <p className="text-sm text-muted-foreground">Loading kids...</p>;
  }

  if (kidProfiles.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No kids to assign yet.</p>
    );
  }

  const allSelected = kidProfiles.every(({ profile }) =>
    value.includes(profile.userId),
  );

  const handleToggleAll = () => {
    onChange(
      allSelected ? [] : kidProfiles.map(({ profile }) => profile.userId),
    );
  };

  return (
    <div className="flex flex-col gap-1">
      {kidProfiles.length > 1 && (
        <Button
          type="button"
          variant="link"
          size="tight"
          className="self-end text-xs"
          onClick={handleToggleAll}
        >
          {allSelected ? "Clear all" : "Select all"}
        </Button>
      )}
      <ToggleGroup
        type="multiple"
        value={value}
        onValueChange={onChange}
        className="flex w-full flex-wrap justify-start gap-1"
      >
        {kidProfiles.map(({ username, profile }) => {
          const name = profile.firstName || username;
          return (
            <ToggleGroupItem
              key={profile.userId}
              value={profile.userId}
              aria-label={name}
              className={cn(optionTileClassName, "w-20")}
            >
              <Avatar className="size-11 ring-2 ring-muted group-data-[state=on]:ring-highlight">
                <AvatarImage src={profile.avatarUrl} alt={name} />
                <AvatarFallback>{firstInitial(name)}</AvatarFallback>
              </Avatar>
              <span className="max-w-full truncate text-xs">{name}</span>
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
    </div>
  );
};
