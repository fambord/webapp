import { DataTableCore } from "@/common/datatable/DataTableCore";
import { AppTableFeatures } from "@/common/datatable/tableFeatures";
import { Button } from "@/common/ui/actions/button";
import { Card } from "@/common/ui/surfaces/card";
import { ApprovalActionModal } from "@/features/approvals/components/ApprovalActionModal";
import { approvalListColumns } from "@/features/approvals/datatable/ApprovalListColumns";
import { BaseApprovalResponse } from "@/features/approvals/types";
import { Table } from "@tanstack/react-table";
import { CheckCheckIcon } from "lucide-react";
import { useState } from "react";

const BulkApproveAction = ({
  table,
}: {
  table: Table<AppTableFeatures, BaseApprovalResponse>;
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const selected = table
    .getFilteredSelectedRowModel()
    .rows.filter((row) => row.getCanSelect())
    .map((row) => row.original);

  return (
    <>
      <Button
        variant="primary"
        size="sm"
        disabled={selected.length === 0}
        onClick={() => setIsModalOpen(true)}
      >
        <CheckCheckIcon />
        Approve selected ({selected.length})
      </Button>
      {selected.length > 0 && (
        <ApprovalActionModal
          isOpen={isModalOpen}
          onOpenChange={setIsModalOpen}
          actionType="approve"
          approvals={selected}
          onComplete={() => table.resetRowSelection()}
        />
      )}
    </>
  );
};

export const ApprovalListDatatable = ({
  approvals,
}: {
  approvals: BaseApprovalResponse[];
}) => {
  const initialState = {
    pagination: {
      pageIndex: 0,
      pageSize: 20,
    },
    sorting: [
      {
        id: "approvedAt",
        desc: true,
      },
    ],
    columnFilters: [{ id: "approvalStatus", value: "PENDING_APPROVAL" }],
  };

  return (
    <Card className="p-2">
      <DataTableCore
        title="Approvals"
        columns={approvalListColumns}
        data={approvals}
        initialState={initialState}
        scrollClassName="max-h-[32rem]"
        getRowId={(approval) => approval.approvalId}
        enableRowSelection={(row) =>
          row.original.approvalStatus === "PENDING_APPROVAL"
        }
        actions={(table) => <BulkApproveAction table={table} />}
      />
    </Card>
  );
};
