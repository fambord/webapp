import { AppTableFeatures } from "@/common/datatable/tableFeatures";
import { Button } from "@/common/ui/actions/button";
import { Input } from "@/common/ui/fields/input";
import { RowData, Table as ReactTable } from "@tanstack/react-table";

interface TableSearchBoxProps<TData extends RowData> {
  table: ReactTable<AppTableFeatures, TData>;
}

export const TableSearchBox = <TData extends RowData>({
  table,
}: TableSearchBoxProps<TData>) => {
  return (
    <div className="flex items-center justify-between space-x-2">
      <Input
        placeholder="Search..."
        className="max-w-sm"
        value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
        onChange={(event) =>
          table.getColumn("name")?.setFilterValue(event.target.value)
        }
      />
      <Button onClick={() => console.log(table.getFilteredRowModel().rows)}>
        Log Rows
      </Button>
    </div>
  );
};
