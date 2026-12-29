"use client"

import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type RowSelectionState,
} from "@tanstack/react-table"
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type DataTableProps<Row> = {
  /** Add `enableSorting: true` to each column that people can sort. */
  columns: ColumnDef<Row>[]
  /** Give each record an `id` of its own, or set `getRowId`. */
  data: Row[]
  /** What tells the records apart when `data` changes. Uses `id` by itself. */
  getRowId?: (row: Row, index: number) => string
  /** The id of the column to search. Without it, there is no search box. */
  searchColumn?: string
  pageSize?: number
  selectable?: boolean
  onSelectionChange?: (rows: Row[]) => void
  emptyMessage?: string
}

const rowId = (row: unknown, index: number) =>
  String((row as { id?: string | number }).id ?? index)
/** Makes "tomas" find "Tomás". */
const plain = (value: unknown) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
const ARIA_SORT = { asc: "ascending", desc: "descending" } as const

function selectionColumn<Row>(): ColumnDef<Row> {
  return {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all rows on this page"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Select row ${row.index + 1}`}
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
      />
    ),
  }
}

function DataTable<Row>({
  columns,
  data,
  getRowId = rowId,
  searchColumn,
  pageSize = 10,
  selectable = false,
  onSelectionChange,
  emptyMessage = "No results",
}: DataTableProps<Row>) {
  const [selected, setSelected] = React.useState<RowSelectionState>({})
  const allColumns = React.useMemo(
    () => (selectable ? [selectionColumn<Row>(), ...columns] : columns),
    [columns, selectable]
  )
  const table = useReactTable({
    data,
    columns: allColumns,
    defaultColumn: {
      enableSorting: false,
      filterFn: (row, id, text) => plain(row.getValue(id)).includes(plain(text)),
    },
    initialState: { pagination: { pageIndex: 0, pageSize } },
    state: { rowSelection: selected },
    getRowId,
    // An edit keeps people on their page. A search or a new order goes to the first one, below.
    autoResetPageIndex: false,
    enableRowSelection: selectable,
    onRowSelectionChange: (update) => {
      const next = typeof update === "function" ? update(selected) : update
      setSelected(next)
      onSelectionChange?.(data.filter((row, index) => next[getRowId(row, index)]))
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })
  const search = searchColumn ? table.getColumn(searchColumn) : undefined
  const rows = table.getRowModel().rows
  const found = table.getFilteredRowModel().rows.length
  const pages = Math.max(1, table.getPageCount())
  const page = table.getState().pagination.pageIndex
  // The last row of the last page can be deleted.
  React.useLayoutEffect(() => {
    if (page >= pages) table.setPageIndex(pages - 1)
  }, [page, pages, table])

  return (
    <div data-slot="data-table" className="flex w-full flex-col gap-4">
      {search && (
        <Input
          type="search"
          aria-label="Search the table"
          placeholder="Search"
          className="max-w-xs"
          value={(search.getFilterValue() as string) ?? ""}
          onChange={(event) => {
            search.setFilterValue(event.target.value)
            table.setPageIndex(0)
          }}
        />
      )}
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map(({ id, column, getContext }) => {
                  const sorted = column.getIsSorted()
                  const title = flexRender(
                    column.columnDef.header,
                    getContext()
                  )
                  const Icon = !sorted
                    ? ArrowUpDownIcon
                    : sorted === "asc"
                      ? ArrowUpIcon
                      : ArrowDownIcon
                  return (
                    <TableHead
                      key={id}
                      aria-sort={sorted ? ARIA_SORT[sorted] : undefined}
                    >
                      {column.getCanSort() ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="-ml-2.5"
                          onClick={(event) => {
                            column.getToggleSortingHandler()?.(event)
                            table.setPageIndex(0)
                          }}
                        >
                          {title}
                          <Icon data-icon="inline-end" aria-hidden="true" />
                        </Button>
                      ) : (
                        title
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={allColumns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p aria-live="polite">
          {selectable
            ? `${table.getSelectedRowModel().rows.length} of ${data.length} rows selected`
            : `${found} ${found === 1 ? "row" : "rows"}`}
        </p>
        <div className="flex items-center gap-2">
          <span>
            Page {Math.min(page + 1, pages)} of {pages}
          </span>
          <Button
            variant="outline"
            size="sm"
            // Keeps the focus when it turns off on the first page.
            focusableWhenDisabled
            className="aria-disabled:cursor-default aria-disabled:opacity-50"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            focusableWhenDisabled
            className="aria-disabled:cursor-default aria-disabled:opacity-50"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}

export { DataTable, type ColumnDef }
