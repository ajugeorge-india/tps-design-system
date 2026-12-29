---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 7291250aff9face4
sourceHash: bfc130f74fa44e6e
---

# table

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows rows and columns of data that people read and compare.

## Usage

### When to use

- A short list of records with the same details, such as invoices.
- Numbers that people compare from row to row.

### When not to use

- When people sort, search, or select. Use `data-table`.
- For layout. Use the grid.
- For items with little text and a picture. Use `item`.

## States

| State | What people see | How to set it |
|---|---|---|
| Row under the pointer | A quiet surface | Built in |
| Selected row | A quiet surface that stays | `data-state="selected"` on `TableRow` |
| Too wide | The table scrolls sideways | Built in |
| Empty | One sentence across all columns | Not built in. Use one `TableCell` with `colSpan` |

## Import

```tsx
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--muted`, `--muted-foreground`, `--text-sm`, `--border-width`.

## Rules

- **TB1** **Must:** Put `TableHead` cells in `TableHeader`, and give every column a name.
- **TB2** **Must:** Set `className="text-right"` on numbers, in both `TableHead` and `TableCell`.
- **TB3** **Must:** Say what the table shows in `TableCaption`, or in a heading above it.
- **TB4** **Must:** Do not put `onClick` on a row. Put a link in the first cell.
- **TB7** **Advice:** For a table that only screen readers need, such as the numbers of a chart, set `className="sr-only"` on `Table`.
- **TB5** **Advice:** Put the name of the thing in the first column, with `className="font-medium"`.
- **TB6** **Advice:** Use `TableFooter` for sums.

## Accessibility

- Screen readers read the column name with each cell, because the headings are real heading cells.

## Correct example

```tsx
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const invoices = [
  { id: "INV-1", status: "Paid", total: "€250" },
  { id: "INV-2", status: "Waiting", total: "€150" },
]

export default function Example() {
  return (
    <Table>
      <TableCaption>Invoices from June</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map(({ id, status, total }) => (
          <TableRow key={id}>
            <TableCell className="font-medium">
              <a href={`/invoices/${id}`} className="underline underline-offset-4">
                {id}
              </a>
            </TableCell>
            <TableCell>{status}</TableCell>
            <TableCell className="text-right">{total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```

## Incorrect example

Column names in normal cells, and a row that only a mouse can open:

```tsx
<Table>
  <TableBody>
    <TableRow><TableCell>Invoice</TableCell></TableRow>
    <TableRow onClick={openInvoice}><TableCell>INV-1</TableCell></TableRow>
  </TableBody>
</Table>
```

Use `TableHeader` with `TableHead`, and put a link in the cell.
