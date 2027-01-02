import { MessagesList } from "@/features/messages/components/MessagesList";
import { AlertsList } from "@/features/notifications/components/AlertsList";
import { UserProfileTab } from "@/features/user/components/UserProfileTab";
import { UserGroup } from "@/features/user/types";
import { BellIcon, type LucideIcon, MailsIcon, UserIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface UserSheetTab {
  value: string;
  label: string;
  icon: LucideIcon;
  content: ReactNode;
}

const profileTab: UserSheetTab = {
  value: "profile",
  label: "Profile",
  icon: UserIcon,
  content: <UserProfileTab />,
};

const alertsTab: UserSheetTab = {
  value: "alerts",
  label: "Alerts",
  icon: BellIcon,
  content: <AlertsList />,
};

const messagesTab: UserSheetTab = {
  value: "messages",
  label: "Messages",
  icon: MailsIcon,
  content: <MessagesList />,
};

export const SHEET_TABS_BY_GROUP: Record<UserGroup, UserSheetTab[]> = {
  [UserGroup.ADMIN]: [profileTab],
  [UserGroup.PARENT]: [profileTab, alertsTab, messagesTab],
  [UserGroup.KID]: [profileTab],
  [UserGroup.GUEST]: [profileTab],
};
