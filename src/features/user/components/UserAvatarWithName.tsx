import { UserAvatar } from "@/features/user/components/UserAvatar";

export const UserAvatarWithName = ({
  url,
  name,
}: {
  url: string;
  name?: string;
}) => (
  <div className="flex items-center gap-2">
    <UserAvatar url={url} className="size-7" />
    <span>{name}</span>
  </div>
);
