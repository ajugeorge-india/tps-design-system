import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const invoices = [
  { id: "INV-1", status: "Paid", total: "€250" },
  { id: "INV-2", status: "Waiting", total: "€150" },
]

export default function TableDemo() {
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
            <TableCell className="font-medium">{id}</TableCell>
            <TableCell>{status}</TableCell>
            <TableCell className="text-right">{total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Sum</TableCell>
          <TableCell className="text-right">€400</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
