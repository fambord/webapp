import { Button } from "@/common/ui/actions/button";
import { useKidManager } from "@/features/parents/hooks/useKidManager";
import { UserAvatar } from "@/features/user/components/UserAvatar";
import { Link } from "@tanstack/react-router";
import { UsersIcon } from "lucide-react";

export const KidFilterButtons = ({ activeKid }: { activeKid?: string }) => {
  const { kidProfiles } = useKidManager();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant={activeKid ? "outline" : "primary"}
        size="sm"
        aria-pressed={!activeKid}
        asChild
      >
        <Link
          to="/parents/ledger"
          search={(prev) => ({ ...prev, kid: undefined })}
        >
          <UsersIcon />
          All
        </Link>
      </Button>
      {kidProfiles.map(({ profile }) => {
        const isActive = activeKid === profile.userId;
        return (
          <Button
            key={profile.userId}
            variant={isActive ? "primary" : "outline"}
            size="sm"
            aria-pressed={isActive}
            asChild
          >
            <Link
              to="/parents/ledger"
              search={(prev) => ({ ...prev, kid: profile.userId })}
            >
              <UserAvatar url={profile.avatarUrl} className="size-5" />
              {profile.firstName}
            </Link>
          </Button>
        );
      })}
    </div>
  );
};
