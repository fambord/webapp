import { ErrorCard } from "@/common/error/ErrorCard";
import { Button } from "@/common/ui/actions/button";
import { Spinner } from "@/common/ui/feedback/spinner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/common/ui/feedback/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/common/ui/overlay/dropdown-menu";
import { Tile } from "@/common/ui/surfaces/Tile";
import { KidApprovalsCard } from "@/features/parents/components/KidApprovalsCard";
import { KidAssignedTasksCard } from "@/features/parents/components/KidAssignedTasksCard";
import { KidProfileCard } from "@/features/parents/components/KidProfileCard";
import { useUserProfile } from "@/features/user/hooks/useUserProfile";
import { Link } from "@tanstack/react-router";
import { HistoryIcon, SettingsIcon, UserCogIcon } from "lucide-react";

interface KidSummaryTileProps {
  id: string;
}

export const KidSummaryTile = ({ id }: KidSummaryTileProps) => {
  const { data: userProfile, isLoading, error } = useUserProfile(id);

  if (isLoading) return <Spinner size="xl" />;
  if (error) {
    return (
      <ErrorCard
        error={error.message ? error : new Error("Error fetching user profile")}
      />
    );
  }
  if (!userProfile) {
    return <ErrorCard error={new Error("User not found")} />;
  }

  return (
    <Tile
      title={userProfile.firstName}
      menu={
        <DropdownMenu>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <span className="sr-only">
                    {`Manage ${userProfile.firstName}`}
                  </span>
                  <UserCogIcon />
                </Button>
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent>{`Manage ${userProfile.firstName}`}</TooltipContent>
          </Tooltip>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link to="/parents/settings" search={{ kid: userProfile.userId }}>
                <SettingsIcon className="mr-2 h-4 w-4" />
                Kid settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                to="/parents/approvals"
                search={{ kid: userProfile.userId }}
              >
                <HistoryIcon className="mr-2 h-4 w-4" />
                View history
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      }
    >
      <div className="grid grid-cols-1 md:flex md:flex-row justify-center gap-2">
        <div className="min-w-1/4">
          <KidProfileCard userProfile={userProfile} />
        </div>
        <div className="min-w-3/4 flex flex-col gap-2">
          <KidApprovalsCard userProfile={userProfile} />
          <KidAssignedTasksCard userProfile={userProfile} />
        </div>
      </div>
    </Tile>
  );
};
