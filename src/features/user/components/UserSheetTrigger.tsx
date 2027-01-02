import { CountBubble } from "@/common/ui/display/count-bubble";
import { UserAvatar } from "@/features/user/components/UserAvatar";
import { useProfile } from "@/features/user/hooks/useProfile";
import { useUserSheet } from "@/features/user/hooks/useUserSheet";
import { User2Icon } from "lucide-react";

interface UserSheetTriggerProps {
  alertCount?: number;
  messageCount?: number;
}

export const UserSheetTrigger = ({
  alertCount = 0,
  messageCount = 0,
}: UserSheetTriggerProps) => {
  const { profile } = useProfile();
  const { openUserSheet } = useUserSheet();

  const label = [
    "Open user menu",
    alertCount > 0 && `${alertCount} alerts`,
    messageCount > 0 && `${messageCount} messages`,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <button
      type="button"
      aria-label={label}
      className="relative cursor-pointer rounded-full"
      onClick={() => openUserSheet()}
    >
      {profile ? (
        <UserAvatar url={profile.avatarUrl} className="size-10" />
      ) : (
        <User2Icon className="size-10" />
      )}
      <CountBubble
        count={alertCount}
        variant="alert"
        position="top-left"
        className="ring-header"
      />
      <CountBubble
        count={messageCount}
        variant="message"
        position="top-right"
        className="ring-header"
      />
    </button>
  );
};
