import {
  StyledCoinsIcon,
  StyledPiggyBankIcon,
} from "@/common/ui/display/styled-icons";
import { DataCard } from "@/common/ui/surfaces/DataCard";
import { formatCents } from "@/common/utils/formatCents";
import { CashoutButton } from "@/features/allowance/components/CashoutButton";
import { getRangeLabel, LedgerRange } from "@/features/ledger/dateRange";
import { useLedgerData } from "@/features/ledger/hooks/useLedgerData";
import { useKidManager } from "@/features/parents/hooks/useKidManager";
import { useUserProfile } from "@/features/user/hooks/useUserProfile";
import { BanknoteIcon, ClockIcon } from "lucide-react";

type LedgerStats = ReturnType<typeof useLedgerData>["stats"];

const plural = (count: number, word: string) =>
  `${count} ${count === 1 ? word : `${word}s`}`;

const KidBalanceCard = ({ kid }: { kid: string }) => {
  const { userProfile, isLoading } = useUserProfile(kid);
  return (
    <DataCard
      label={userProfile ? `${userProfile.firstName}'s balance` : "Balance"}
      data={userProfile?.piggyBankDisplay}
      message={userProfile && `${userProfile.pointTotal} points available`}
      badge={
        userProfile && (
          <CashoutButton userProfile={userProfile} label="Cash out" />
        )
      }
      loading={isLoading}
    />
  );
};

const FamilyBalanceCard = () => {
  const { kidProfiles, isLoadingIds } = useKidManager();
  const piggyBankCents = kidProfiles.reduce(
    (total, { profile }) => total + (profile.piggyBankCents || 0),
    0,
  );
  const pointTotal = kidProfiles.reduce(
    (total, { profile }) => total + (profile.pointTotal || 0),
    0,
  );
  return (
    <DataCard
      label="Family balance"
      data={formatCents(piggyBankCents)}
      message={`${pointTotal} points available across ${plural(kidProfiles.length, "kid")}`}
      badge={<StyledPiggyBankIcon className="size-12" />}
      loading={isLoadingIds}
    />
  );
};

export const LedgerSummaryBar = ({
  kid,
  range,
  stats,
  isLoading,
}: {
  kid?: string;
  range: LedgerRange;
  stats: LedgerStats;
  isLoading: boolean;
}) => {
  const rangeLabel = getRangeLabel(range);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <DataCard
        label="Pending approvals"
        data={stats.pendingCount}
        message={`${stats.pendingPoints} points waiting`}
        badge={<ClockIcon className="size-12 text-warning" />}
        loading={isLoading}
      />
      <DataCard
        label="Points awarded"
        data={stats.pointsAwarded}
        message={`${plural(stats.approvedCount, "task")} approved · ${rangeLabel}`}
        badge={<StyledCoinsIcon className="size-12" />}
        loading={isLoading}
      />
      <DataCard
        label="Converted to allowance"
        data={formatCents(stats.amountConvertedCents)}
        message={`${stats.pointsConverted} points in ${plural(stats.conversionCount, "conversion")} · ${rangeLabel}`}
        badge={<BanknoteIcon className="size-12 text-secondary" />}
        loading={isLoading}
      />
      {kid ? <KidBalanceCard kid={kid} /> : <FamilyBalanceCard />}
    </div>
  );
};
