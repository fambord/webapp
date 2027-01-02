import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/common/ui/display/avatar";

export const UserAvatar = ({
  url,
  className,
}: {
  url: string;
  className?: string;
}) => {
  const initials = "?";

  return (
    <Avatar className={className}>
      <AvatarImage src={url} alt="Avatar" />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
};
