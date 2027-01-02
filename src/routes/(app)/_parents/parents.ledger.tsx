import { PageContainer } from "@/common/layout/PageContainer";
import { AllowanceLedgerDatatable } from "@/features/allowance/datatable/AllowanceLedgerDatatable";
import { ApprovalListDatatable } from "@/features/approvals/datatable/ApprovalListDatatable";
import { DateRangeButtons } from "@/features/ledger/components/DateRangeButtons";
import { KidFilterButtons } from "@/features/ledger/components/KidFilterButtons";
import { LedgerSummaryBar } from "@/features/ledger/components/LedgerSummaryBar";
import {
  DEFAULT_LEDGER_RANGE,
  LEDGER_RANGE_VALUES,
} from "@/features/ledger/dateRange";
import { useLedgerData } from "@/features/ledger/hooks/useLedgerData";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

export const Route = createFileRoute("/(app)/_parents/parents/ledger")({
  validateSearch: z.object({
    kid: z.string().optional().catch(undefined),
    range: z.enum(LEDGER_RANGE_VALUES).optional().catch(undefined),
  }),
  component: ParentsLedgerPage,
});

function ParentsLedgerPage() {
  const { kid, range = DEFAULT_LEDGER_RANGE } = Route.useSearch();
  const { approvals, ledgerEntries, stats, isLoading } = useLedgerData({
    kid,
    range,
  });

  return (
    <PageContainer
      title="Parents | Ledger"
      description="Review task approvals and allowance conversions."
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <KidFilterButtons activeKid={kid} />
          <DateRangeButtons activeRange={range} />
        </div>
        <LedgerSummaryBar
          kid={kid}
          range={range}
          stats={stats}
          isLoading={isLoading}
        />
        <ApprovalListDatatable key={kid ?? "all"} approvals={approvals} />
        <AllowanceLedgerDatatable entries={ledgerEntries} />
      </div>
    </PageContainer>
  );
}
