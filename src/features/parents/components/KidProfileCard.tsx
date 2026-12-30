import { Button } from "@/common/ui/actions/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/common/ui/display/avatar";
import { Coin } from "@/common/ui/display/coin";
import { ActionModal } from "@/common/ui/overlay/ActionModal";
import { StatValue } from "@/common/ui/typography/typography";
import { firstInitial } from "@/common/utils/firstInitial";
import { useCashout } from "@/features/allowance/hooks/useCashout";
import { useApprovalCounts } from "@/features/approvals/hooks/useApprovalCounts";
import { useAppSettings } from "@/features/settings/hooks/useAppSettings";
import { UserProfile } from "@/features/user/types";
import {
  CalendarCheckIcon,
  CalendarRangeIcon,
  CalendarSyncIcon,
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
        <div className="flex items-center justify-around gap-2">
          <div>{userProfile.statusEmoji}</div>
          <div className="text-muted-foreground">{userProfile.status}</div>
        </div>
      </div>
      <div className="flex flex-row justify-around">
        <div className="flex flex-col items-center">
          <Coin value={userProfile.pointTotal} />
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
        </div>
        <div className="flex flex-col items-center">
          <StatValue>{userProfile.piggyBankDisplay}</StatValue>
          <Button>Withdraw</Button>
        </div>
      </div>
      <div>
        <div className="flex flex-row justify-around">
          <div className="flex flex-row items-center">
            <CalendarCheckIcon />
            <StatValue>{daily}</StatValue>
          </div>
          <div className="flex flex-row items-center">
            <CalendarRangeIcon />
            <StatValue>{weekly}</StatValue>
          </div>
          <div className="flex flex-row items-center">
            <CalendarSyncIcon />
            <StatValue>{monthly}</StatValue>
          </div>
        </div>
      </div>
    </div>
  );
};
