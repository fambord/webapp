import {
  AppTableFeatures,
  appTableFeatures,
} from "@/common/datatable/tableFeatures";
import { TableColumnVisibility } from "@/common/datatable/TableColumnVisibility";
import { TablePagination } from "@/common/datatable/TablePagination";
import {
  renderTableBody,
  renderTableHeader,
} from "@/common/datatable/tableUtils";
import {
  Table,
  TableBody,
  TableCaption,
  TableHeader,
} from "@/common/ui/data/table";
import { Header4 } from "@/common/ui/typography/typography";
import { cn } from "@/common/utils/classNames";
import {
  ColumnDef,
  Row,
  RowData,
  type Table as ReactTable,
  TableState,
  useTable,
} from "@tanstack/react-table";
import React from "react";

interface DataTableCoreProps<TData extends RowData> {
  columns: ColumnDef<AppTableFeatures, TData>[];
  data: TData[];
  title?: React.ReactNode;
  actions?:
    | React.ReactNode
    | ((table: ReactTable<AppTableFeatures, TData>) => React.ReactNode);
  options?:
    | React.ReactNode
    | ((table: ReactTable<AppTableFeatures, TData>) => React.ReactNode);
  caption?:
    | React.ReactNode
    | ((table: ReactTable<AppTableFeatures, TData>) => React.ReactNode);
  headerClassName?: string;
  scrollClassName?: string;
  showPagination?: boolean;
  showColumnVisibility?: boolean;
  initialState?: Partial<TableState<AppTableFeatures>>;
  enableRowSelection?:
    boolean | ((row: Row<AppTableFeatures, TData>) => boolean);
  getRowId?: (originalRow: TData, index: number) => string;
}

export const DataTableCore = <TData extends RowData>({
  columns,
  data,
  title,
  actions,
  caption,
  options,
  headerClassName,
  scrollClassName,
  showPagination = true,
  showColumnVisibility = true,
  initialState,
  enableRowSelection,
  getRowId,
}: DataTableCoreProps<TData>) => {
  const table = useTable({
    features: appTableFeatures,
    data,
    columns,
    initialState,
    enableRowSelection,
    getRowId,
  });

  const actionsToolbar =
    typeof actions === "function" ? actions(table) : actions;

  const optionsToolbar =
    typeof options === "function" ? options(table) : options;

  const renderedCaption =
    typeof caption === "function" ? caption(table) : caption;

  return (
    <div className="space-y-2">
      <Header4 className="mb-0 text-center">{title}</Header4>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showColumnVisibility && <TableColumnVisibility table={table} />}
          {optionsToolbar}
        </div>
        <div>{actionsToolbar}</div>
      </div>
      <Table
        containerClassName={cn(
          scrollClassName && "overflow-y-auto",
          scrollClassName,
        )}
      >
        <TableHeader
          className={cn(
            "bg-muted px-2",
            scrollClassName && "sticky top-0 z-10",
            headerClassName,
          )}
        >
          {renderTableHeader(table)}
        </TableHeader>
        <TableBody>{renderTableBody({ table, columns })}</TableBody>
        <TableCaption>{renderedCaption}</TableCaption>
      </Table>
      {showPagination && <TablePagination table={table} />}
    </div>
  );
};
