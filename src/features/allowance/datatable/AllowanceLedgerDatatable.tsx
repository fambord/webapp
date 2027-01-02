import { DataTableCore } from "@/common/datatable/DataTableCore";
import { Card } from "@/common/ui/surfaces/card";
import { allowanceLedgerColumns } from "@/features/allowance/datatable/AllowanceLedgerColumns";
import { AllowanceLedgerEntry } from "@/features/allowance/types";

const initialState = {
  pagination: { pageIndex: 0, pageSize: 20 },
  sorting: [{ id: "createdAt", desc: true }],
};

export const AllowanceLedgerDatatable = ({
  entries,
}: {
  entries: AllowanceLedgerEntry[];
}) => (
  <Card className="p-2">
    <DataTableCore
      title="Allowance Conversions"
      columns={allowanceLedgerColumns}
      data={entries}
      initialState={initialState}
      scrollClassName="max-h-96"
    />
  </Card>
);
