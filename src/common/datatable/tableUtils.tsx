import { AppTableFeatures } from "@/common/datatable/tableFeatures";
import { TableCell, TableHead, TableRow } from "@/common/ui/data/table";
import {
  ColumnDef,
  flexRender,
  RowData,
  Table as ReactTable,
} from "@tanstack/react-table";

export const renderTableHeader = <TData extends RowData>(
  table: ReactTable<AppTableFeatures, TData>,
) => {
  return table.getHeaderGroups().map((headerGroup) => (
    <TableRow key={headerGroup.id}>
      {headerGroup.headers.map((header) => (
        <TableHead
          key={header.id}
          className={header.column.columnDef.meta?.className}
        >
          {header.isPlaceholder
            ? null
            : flexRender(header.column.columnDef.header, header.getContext())}
        </TableHead>
      ))}
    </TableRow>
  ));
};

export const renderTableBody = <TData extends RowData>({
  table,
  columns,
}: {
  table: ReactTable<AppTableFeatures, TData>;
  columns: ColumnDef<AppTableFeatures, TData>[];
}) => {
  return table.getRowModel().rows?.length ? (
    table.getRowModel().rows.map((row) => (
      <TableRow
        key={row.id}
        className="group/row"
        data-state={row.getIsSelected() && "selected"}
      >
        {row.getVisibleCells().map((cell) => (
          <TableCell
            key={cell.id}
            className={cell.column.columnDef.meta?.className}
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </TableCell>
        ))}
      </TableRow>
    ))
  ) : (
    <TableRow>
      <TableCell colSpan={columns.length} className="h-24 text-center">
        No results.
      </TableCell>
    </TableRow>
  );
};
