import { useAuth } from "@/features/auth/hooks/useAuth";
import { useMessages } from "@/features/messages/hooks/useMessages";
import { useAlerts } from "@/features/notifications/hooks/useAlerts";
import { UserSheetTrigger } from "@/features/user/components/UserSheetTrigger";
import { UserGroup } from "@/features/user/types";
import type { ReactNode } from "react";

const ParentSheetTrigger = () => {
  const { count: alertCount } = useAlerts();
  const { count: messageCount } = useMessages();

  return (
    <UserSheetTrigger alertCount={alertCount} messageCount={messageCount} />
  );
};

const TRIGGER_BY_GROUP: Record<UserGroup, ReactNode> = {
  [UserGroup.ADMIN]: <UserSheetTrigger />,
  [UserGroup.PARENT]: <ParentSheetTrigger />,
  [UserGroup.KID]: <UserSheetTrigger />,
  [UserGroup.GUEST]: <UserSheetTrigger />,
};

export const HeaderUserSheetTrigger = () => {
  const { user } = useAuth();

  return user?.group ? TRIGGER_BY_GROUP[user.group] : <UserSheetTrigger />;
};
