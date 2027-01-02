import { Button } from "@/common/ui/actions/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/common/ui/feedback/tooltip";
import { ActionModal } from "@/common/ui/overlay/ActionModal";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { LogOutIcon } from "lucide-react";

export const QuickLogoutButton = () => {
  const logoutModalProps = useLogout();

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="size-10 [&_svg]:size-5"
            onClick={() => logoutModalProps.onOpenChange(true)}
          >
            <span className="sr-only">Log out</span>
            <LogOutIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Log out</TooltipContent>
      </Tooltip>
      <ActionModal {...logoutModalProps} />
    </>
  );
};
