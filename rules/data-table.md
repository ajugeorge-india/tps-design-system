---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: ee71f8737f06d5ff
sourceHash: 7c2e91020944322f
---

# data-table

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows records in a table with sorting, search, pages, and row selection. Everything works in the
browser, on data that is already loaded.

## Usage

### When to use

- A list that people sort, search, or select from, such as orders or customers.
- More rows than fit on one screen.

### When not to use

- For a few rows that only need reading. Use `table`.
- For items with a picture and little text. Use `item` or `card`.
- For more than a few thousand rows. They need sorting and pages on the server, which is not built in.

## States

| State | What people see | How to set it |
|---|---|---|
| Sorted | An arrow in the heading shows the direction | Press the heading. Needs `enableSorting: true` on the column |
| Selected | A quiet surface behind the row, and a count below the table | `selectable` |
| Nothing found | One sentence in the table | `emptyMessage` |
| Loading | Rows of quiet bars | Not built in. Show `skeleton` in place of the table |

## Import

```tsx
import { DataTable } from "@/components/ui/data-table"
```

## Variants and sizes

None.

## Tokens used

`--muted-foreground`, `--radius-lg`, `--text-sm`, `--border-width`.

## Rules

- **DT1** **Must:** Define `columns` outside the component, or in `useMemo`. A new list on every render slows the table down.
- **DT2** **Must:** Set `enableSorting: true` on each column that people want to sort. Columns do not sort without it.
- **DT3** **Must:** Set `searchColumn` to the `accessorKey` of the column that people search, usually the name.
- **DT4** **Must:** Write `emptyMessage` for a search without results, such as "No customer has that name". When there are no records at all, show `empty` in place of the table.
- **DT5** **Must:** Read selected rows with `onSelectionChange`, which gives the records themselves.
- **DT8** **Must:** Give each record an `id` that never changes, or set `getRowId`. The table uses it to keep the page, the selection, and the focus after an edit.
- **DT6** **Advice:** Put actions for the selected rows above the table, and show them only when something is selected.
- **DT7** **Advice:** Show 10 to 25 rows on each page with `pageSize`.

## Accessibility

- The headings are buttons, and the sort direction is read out. Each checkbox has a name. All of this is built in.

## Correct example

```tsx
import { type ColumnDef, DataTable } from "@/components/ui/data-table"

type Order = { id: string; customer: string; total: number }
const orders: Order[] = [
  { id: "2041", customer: "Noor Haddad", total: 45 },
  { id: "2042", customer: "Emil Larsen", total: 98 },
]
const columns: ColumnDef<Order>[] = [
  { accessorKey: "id", header: "Order" },
  { accessorKey: "customer", header: "Customer", enableSorting: true },
  { accessorKey: "total", header: "Total", enableSorting: true, cell: ({ row }) => `€${row.original.total}` },
]

export default function Example() {
  return <DataTable columns={columns} data={orders} searchColumn="customer" emptyMessage="No customer has that name" />
}
```

## Incorrect example

Columns made again on every render, and a search in a column that does not exist:

```tsx
function Orders({ orders }) {
  const columns = [{ accessorKey: "customer", header: "Customer" }]
  return <DataTable columns={columns} data={orders} searchColumn="name" />
}
```

Move `columns` outside, set `searchColumn` to `customer`, and add `enableSorting: true`.
