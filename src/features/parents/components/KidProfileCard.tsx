import { Button } from "@/common/ui/actions/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/common/ui/display/avatar";
import { Coin } from "@/common/ui/display/coin";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/common/ui/feedback/tooltip";
import { SectionTitle, StatValue } from "@/common/ui/typography/typography";
import { firstInitial } from "@/common/utils/firstInitial";
import { CashoutButton } from "@/features/allowance/components/CashoutButton";
import { useApprovalCounts } from "@/features/approvals/hooks/useApprovalCounts";
import { UserProfile } from "@/features/user/types";
import {
  CalendarCheckIcon,
  CalendarRangeIcon,
  CalendarSyncIcon,
  PiggyBankIcon,
} from "lucide-react";

export const KidProfileCard = ({
  userProfile,
}: {
  userProfile: UserProfile;
}) => {
  const { daily, weekly, monthly } = useApprovalCounts(userProfile.userId);
  const approvalStats = [
    {
      label: "Today",
      value: daily,
      Icon: CalendarCheckIcon,
      period: "today",
    },
    {
      label: "Last 7 days",
      value: weekly,
      Icon: CalendarRangeIcon,
      period: "in the last 7 days",
    },
    {
      label: "Last month",
      value: monthly,
      Icon: CalendarSyncIcon,
      period: "in the last month",
    },
  ];

  return (
    <div className="p-0 flex flex-col gap-4">
      <div className="flex flex-col items-center gap-2">
        <Avatar className="h-32 w-32 shadow-lg">
          <AvatarImage src={userProfile.avatarUrl} alt="Avatar" />
          <AvatarFallback>{firstInitial(userProfile.username)}</AvatarFallback>
        </Avatar>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex max-w-full items-center justify-around gap-2">
              <div>{userProfile.statusEmoji}</div>
              <div className="truncate text-muted-foreground">
                {userProfile.status || "No status set"}
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            {userProfile.status
              ? `${userProfile.firstName}'s status: ${userProfile.statusEmoji} ${userProfile.status}`
              : `${userProfile.firstName} hasn't set a status`}
          </TooltipContent>
        </Tooltip>
      </div>
      <div className="grid grid-flow-col grid-cols-2 grid-rows-[auto_auto] place-items-center gap-2">
        <div className="flex flex-col items-center">
          <Coin value={userProfile.pointTotal} />
          <div className="text-xs text-muted-foreground">Points</div>
        </div>
        <CashoutButton userProfile={userProfile} />
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex flex-col items-center">
              <div className="flex h-10 flex-row items-center gap-1">
                <PiggyBankIcon />
                <StatValue className="m-0">
                  {userProfile.piggyBankDisplay}
                </StatValue>
              </div>
              <div className="text-xs text-muted-foreground">Piggy bank</div>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            {`${userProfile.firstName}'s piggy bank balance`}
          </TooltipContent>
        </Tooltip>
        <Button variant="secondary">Withdraw</Button>
      </div>
      <div className="flex flex-col gap-2 mt-2">
        <SectionTitle className="m-0 pt-0 text-center text-sm text-muted-foreground">
          Tasks approved
        </SectionTitle>
        <div className="grid grid-cols-3 place-items-center">
          {approvalStats.map(({ label, value, Icon, period }) => (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <div className="flex flex-col items-center">
                  <div className="flex flex-row items-center gap-1">
                    <Icon />
                    <StatValue className="m-0">{value}</StatValue>
                  </div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                {`${value} ${value === 1 ? "task" : "tasks"} approved ${period}`}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </div>
  );
};
