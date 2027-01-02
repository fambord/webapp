import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/common/ui/overlay/sheet";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/common/ui/surfaces/tabs";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { UserAvatar } from "@/features/user/components/UserAvatar";
import { useProfile } from "@/features/user/hooks/useProfile";
import { useUserSheet } from "@/features/user/hooks/useUserSheet";
import { SHEET_TABS_BY_GROUP } from "@/features/user/userSheetTabs";
import { User2Icon } from "lucide-react";

export const ManageUserSheet = () => {
  const { profile } = useProfile();
  const { user } = useAuth();
  const { open, setOpen, tab, setTab } = useUserSheet();

  const tabs = user?.group ? SHEET_TABS_BY_GROUP[user.group] : [];
  const activeTab = tabs.some((t) => t.value === tab) ? tab : tabs[0]?.value;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>
            <div className="flex justify-start items-center mr-6 gap-2">
              {profile ? (
                <UserAvatar url={profile?.avatarUrl} />
              ) : (
                <User2Icon />
              )}
              <div className="flex flex-col w-full text-left border border-muted rounded-lg p-4">
                <div className="text-md font-semibold">{profile?.username}</div>
                <div className="text-sm font-normal">
                  {user?.group.toUpperCase()}
                </div>
              </div>
            </div>
          </SheetTitle>
          <SheetDescription className="sr-only">
            User Dropdown Menu
          </SheetDescription>
        </SheetHeader>
        {tabs.length > 1 ? (
          <Tabs value={activeTab} onValueChange={setTab}>
            <TabsList className="mx-4 w-auto">
              {tabs.map(({ value, label, icon: Icon }) => (
                <TabsTrigger key={value} value={value}>
                  <Icon />
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {tabs.map(({ value, content }) => (
              <TabsContent key={value} value={value} className="pt-2">
                {content}
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          tabs[0]?.content
        )}
      </SheetContent>
    </Sheet>
  );
};
