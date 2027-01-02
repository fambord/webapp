import { useAllowanceLedgerQuery } from "@/features/allowance/hooks/useAllowanceLedgerQuery";
import { useApprovalsQuery } from "@/features/approvals/hooks/useApprovalsQuery";
import {
  getRangeStart,
  isOnOrAfter,
  LedgerRange,
} from "@/features/ledger/dateRange";
import { useMemo } from "react";

const sum = <T>(items: T[], value: (item: T) => number) =>
  items.reduce((total, item) => total + (value(item) || 0), 0);

export const useLedgerData = ({
  kid,
  range,
}: {
  kid?: string;
  range: LedgerRange;
}) => {
  const { approvals: approvalsResponse, isLoading: isLoadingApprovals } =
    useApprovalsQuery();
  const { ledger: ledgerResponse, isLoading: isLoadingLedger } =
    useAllowanceLedgerQuery();

  return useMemo(() => {
    const start = getRangeStart(range);
    const isKidMatch = (userId: string) => !kid || userId === kid;

    const approvals = (approvalsResponse?.data ?? []).filter(
      (approval) =>
        isKidMatch(approval.userId) &&
        (approval.approvalStatus === "PENDING_APPROVAL" ||
          isOnOrAfter(approval.approvedAt ?? approval.completedAt, start)),
    );
    const ledgerEntries = (ledgerResponse?.data ?? []).filter(
      (entry) =>
        isKidMatch(entry.userId) && isOnOrAfter(entry.createdAt, start),
    );

    const pending = approvals.filter(
      (approval) => approval.approvalStatus === "PENDING_APPROVAL",
    );
    const approved = approvals.filter(
      (approval) => approval.approvalStatus === "APPROVED",
    );

    return {
      approvals,
      ledgerEntries,
      isLoading: isLoadingApprovals || isLoadingLedger,
      stats: {
        pendingCount: pending.length,
        pendingPoints: sum(pending, (a) => a.pointsPossible),
        approvedCount: approved.length,
        pointsAwarded: sum(approved, (a) => a.pointsAwarded),
        conversionCount: ledgerEntries.length,
        pointsConverted: sum(ledgerEntries, (e) => e.pointsConverted),
        amountConvertedCents: sum(ledgerEntries, (e) => e.amountCents),
      },
    };
  }, [
    approvalsResponse,
    ledgerResponse,
    kid,
    range,
    isLoadingApprovals,
    isLoadingLedger,
  ]);
};
