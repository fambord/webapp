import { Button } from "@/common/ui/actions/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/common/ui/feedback/tooltip";
import { ActionModal } from "@/common/ui/overlay/ActionModal";
import { useCashout } from "@/features/allowance/hooks/useCashout";
import { useAppSettings } from "@/features/settings/hooks/useAppSettings";
import { UserProfile } from "@/features/user/types";
import { toast } from "sonner";

export const CashoutButton = ({
  userProfile,
  label = "Convert",
}: {
  userProfile: UserProfile;
  label?: string;
}) => {
  const { settings } = useAppSettings();
  const { cashoutAsync, isCashingOut } = useCashout();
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

  const handleConvert = async () => {
    const { data } = await cashoutAsync(userProfile.userId);
    if (!data) {
      toast.info("Not enough points to convert to a whole dollar");
      return;
    }
    toast.success(
      `Converted ${data.pointsConverted} points to $${(
        data.amountCents / 100
      ).toFixed(2)}`,
    );
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex" tabIndex={canConvert ? undefined : 0}>
          <ActionModal
            trigger={
              <Button variant="primary" disabled={!canConvert}>
                {label}
              </Button>
            }
            title="Convert points?"
            description={
              pointsPerDollar
                ? `Convert ${userProfile.pointTotal} points to about $${estimatedDollars} for ${userProfile.firstName}? (${pointsPerDollar} points = $1)`
                : `Convert ${userProfile.firstName}'s points to dollars?`
            }
            onConfirm={handleConvert}
          />
        </span>
      </TooltipTrigger>
      <TooltipContent>{getConvertTooltip()}</TooltipContent>
    </Tooltip>
  );
};
