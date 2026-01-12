"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  type ColumnDef,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  emptyMessage?: string;
  emptyDescription?: string;
  columnVisibility?: VisibilityState;
  onColumnVisibilityChange?: (visibility: VisibilityState) => void;
  minRows?: number;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  emptyMessage = "No data",
  emptyDescription = "No records found.",
  columnVisibility = {},
  onColumnVisibilityChange,
  minRows = 0,
}: DataTableProps<TData, TValue>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: {
      columnVisibility,
    },
    onColumnVisibilityChange: (updater) => {
      const newVisibility =
        typeof updater === "function" ? updater(columnVisibility) : updater;
      onColumnVisibilityChange?.(newVisibility);
    },
  });
  const rows = table.getRowModel().rows;
  const visibleColumnCount = Math.max(
    table.getVisibleLeafColumns().length,
    1
  );
  const fillerRowCount =
    minRows > 0 && rows.length > 0 && rows.length < minRows
      ? minRows - rows.length
      : 0;

  // Calculate minimum height to prevent layout shift during pagination
  // Content rows are 48px (p-2 padding + content), header is h-10 (40px)
  const ROW_HEIGHT_PX = 49; // 48px content + 1px border
  const HEADER_HEIGHT_PX = 41;
  const tableMinHeight = minRows > 0 
    ? `${HEADER_HEIGHT_PX + (minRows * ROW_HEIGHT_PX)}px`
    : undefined;

  return (
    <div className="rounded-md border" style={{ minHeight: tableMinHeight }}>
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            <>
              {rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="h-10"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
              {fillerRowCount > 0 &&
                Array.from({ length: fillerRowCount }).map((_, rowIndex) => (
                  <TableRow
                    key={`filler-${rowIndex}`}
                    aria-hidden="true"
                    className="h-[48px] hover:bg-transparent"
                  >
                    {Array.from({ length: visibleColumnCount }).map(
                      (_, cellIndex) => (
                        <TableCell
                          key={`filler-${rowIndex}-${cellIndex}`}
                          className="select-none text-transparent"
                        >
                          &nbsp;
                        </TableCell>
                      )
                    )}
                  </TableRow>
                ))}
            </>
          ) : (
            <TableRow>
              <TableCell colSpan={visibleColumnCount} className="h-24 text-center">
                <div className="text-muted-foreground">
                  <p className="text-lg font-medium">{emptyMessage}</p>
                  <p className="text-sm">{emptyDescription}</p>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export type { VisibilityState };
