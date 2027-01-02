import { DASHBOARD_BY_GROUP } from "@/common/layout/headerNavigation";
import { ThemeSwitch } from "@/common/theme/ThemeSwitch";
import { Button } from "@/common/ui/actions/button";
import { Separator } from "@/common/ui/display/separator";
import { LogoutButton } from "@/features/auth/components/LogoutButton";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { UserSheetStatus } from "@/features/user/components/UserSheetStatus";
import { useUserSheet } from "@/features/user/hooks/useUserSheet";
import { useNavigate } from "@tanstack/react-router";
import { LayoutDashboardIcon, UserPenIcon } from "lucide-react";

export const UserProfileTab = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setOpen } = useUserSheet();

  const navItems = [
    {
      label: "Dashboard",
      href: user?.group ? DASHBOARD_BY_GROUP[user.group] : "/",
      icon: <LayoutDashboardIcon />,
    },
    {
      label: "Profile",
      href: "/profile",
      icon: <UserPenIcon />,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5 px-4">
        <UserSheetStatus />
        <ThemeSwitch />
      </div>
      <Separator />
      <div>
        {navItems.map((item) => (
          <Button
            key={item.label}
            size="lg"
            className="px-6 w-full flex items-center justify-start text-xl text-muted-foreground rounded-none"
            variant={"ghost"}
            onClick={() => {
              setOpen(false);
              navigate({ to: item.href });
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </Button>
        ))}
      </div>
      <Separator className="my-2" />
      <div className="px-6">
        <LogoutButton />
      </div>
    </div>
  );
};
