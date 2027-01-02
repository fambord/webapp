import { Button } from "@/common/ui/actions/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/common/ui/feedback/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/common/ui/overlay/dropdown-menu";
import { useKidManager } from "@/features/parents/hooks/useKidManager";
import { RewardModal } from "@/features/rewards/components/RewardModal";
import { TaskAssignmentModal } from "@/features/tasks/components/TaskAssignmentModal";
import { TaskModal } from "@/features/tasks/components/TaskModal";
import { UserProfile } from "@/features/user/types";
import { GiftIcon, ListPlusIcon, PlusIcon, UserCheckIcon } from "lucide-react";
import { useState } from "react";

export const ParentActionsMenu = () => {
  const { kidProfiles } = useKidManager();
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [rewardModalOpen, setRewardModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [assignKid, setAssignKid] = useState<UserProfile | null>(null);

  const openAssignModal = (kid: UserProfile) => {
    setAssignKid(kid);
    setAssignModalOpen(true);
  };

  return (
    <>
      <DropdownMenu modal={false}>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-10 [&_svg]:size-5"
              >
                <span className="sr-only">Quick actions</span>
                <PlusIcon />
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>Quick actions</TooltipContent>
        </Tooltip>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuLabel>Quick actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setTaskModalOpen(true)}>
            <ListPlusIcon />
            Create task
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger disabled={kidProfiles.length === 0}>
              <UserCheckIcon />
              Assign tasks
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {kidProfiles.map(({ profile }) => (
                <DropdownMenuItem
                  key={profile.userId}
                  onSelect={() => openAssignModal(profile)}
                >
                  {profile.firstName || profile.username}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuItem onSelect={() => setRewardModalOpen(true)}>
            <GiftIcon />
            Create reward
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <TaskModal
        modalOpen={taskModalOpen}
        onModalOpenChange={setTaskModalOpen}
      />
      <RewardModal
        modalOpen={rewardModalOpen}
        onModalOpenChange={setRewardModalOpen}
      />
      {assignKid && (
        <TaskAssignmentModal
          key={assignKid.userId}
          isOpen={assignModalOpen}
          onOpenChange={setAssignModalOpen}
          userId={assignKid.userId}
          username={assignKid.firstName || assignKid.username}
        />
      )}
    </>
  );
};
