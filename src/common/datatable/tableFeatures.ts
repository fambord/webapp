import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrHas,
  filterFn_arrIncludes,
  filterFn_arrIncludesSome,
  filterFn_equals,
  filterFn_inDateRange,
  filterFn_includesString,
  filterFn_inNumberRange,
  filterFn_weakEquals,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table";

// Column widths are set per column with Tailwind classes via
// `meta.className` (applied to both <th> and <td> in tableUtils.tsx), e.g.
// `meta: { className: "w-20" }`. The table uses the browser's automatic
// layout: fixed-width columns keep their size and unsized columns share the
// remaining space.
//
// Future option: if a table needs user-resizable or saved widths, register
// TanStack's `columnSizingFeature` + `columnResizingFeature`, move widths to
// `size`/`minSize`, and apply them via CSS variables on <table> (see the
// TanStack "column-resizing-performant" example). Keep `columnResizeMode`
// on "onEnd" unless widths are applied through CSS variables.
export interface AppColumnMeta {
  className?: string;
}

export const appTableFeatures = tableFeatures({
  columnMeta: {} as AppColumnMeta,
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: {
    arrHas: filterFn_arrHas,
    arrIncludes: filterFn_arrIncludes,
    arrIncludesSome: filterFn_arrIncludesSome,
    equals: filterFn_equals,
    inDateRange: filterFn_inDateRange,
    includesString: filterFn_includesString,
    inNumberRange: filterFn_inNumberRange,
    weakEquals: filterFn_weakEquals,
  },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
});

export type AppTableFeatures = typeof appTableFeatures;
