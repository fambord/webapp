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
import { ActionModal } from "@/common/ui/overlay/ActionModal";
import { SectionTitle, StatValue } from "@/common/ui/typography/typography";
import { firstInitial } from "@/common/utils/firstInitial";
import { useCashout } from "@/features/allowance/hooks/useCashout";
import { useApprovalCounts } from "@/features/approvals/hooks/useApprovalCounts";
import { useAppSettings } from "@/features/settings/hooks/useAppSettings";
import { UserProfile } from "@/features/user/types";
import {
  CalendarCheckIcon,
  CalendarRangeIcon,
  CalendarSyncIcon,
  PiggyBankIcon,
} from "lucide-react";
import { toast } from "sonner";

export const KidProfileCard = ({
  userProfile,
}: {
  userProfile: UserProfile;
}) => {
  const { daily, weekly, monthly } = useApprovalCounts(userProfile.userId);
  const { settings } = useAppSettings();
  const { cashoutMutation, isCashingOut } = useCashout();
  const pointsPerDollar = settings?.pointsPerDollar;
  const estimatedDollars = pointsPerDollar
    ? Math.floor(userProfile.pointTotal / pointsPerDollar)
    : undefined;
  const canConvert =
    !isCashingOut &&
    userProfile.pointTotal > 0 &&
    (estimatedDollars === undefined || estimatedDollars > 0);
  const getConvertTooltip = () => {
    if (isCashingOut) return "Converting...";
    if (userProfile.pointTotal <= 0) return "No points to convert";
    if (!pointsPerDollar || estimatedDollars === undefined) {
      return "Convert points to dollars";
    }
    if (estimatedDollars === 0) {
      return `Needs at least ${pointsPerDollar} points to convert (${pointsPerDollar - userProfile.pointTotal} more)`;
    }
    return `Convert ${estimatedDollars * pointsPerDollar} points to $${estimatedDollars}`;
  };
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

  const handleConvert = () => {
    cashoutMutation(userProfile.userId, {
      onSuccess: ({ data }) => {
        if (!data) {
          toast.info("Not enough points to convert to a whole dollar");
          return;
        }
        toast.success(
          `Converted ${data.pointsConverted} points to $${(
            data.amountCents / 100
          ).toFixed(2)}`,
        );
      },
    });
  };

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
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex" tabIndex={canConvert ? undefined : 0}>
              <ActionModal
                trigger={
                  <Button variant="primary" disabled={!canConvert}>
                    Convert
                  </Button>
                }
                title="Convert points?"
                description={
                  pointsPerDollar
                    ? `Convert ${userProfile.pointTotal} points to about $${estimatedDollars} for ${userProfile.firstName}? (${pointsPerDollar} points = $1)`
                    : `Convert ${userProfile.firstName}'s points to dollars?`
                }
                onCancel={() => {}}
                onConfirm={handleConvert}
              />
            </span>
          </TooltipTrigger>
          <TooltipContent>{getConvertTooltip()}</TooltipContent>
        </Tooltip>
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
