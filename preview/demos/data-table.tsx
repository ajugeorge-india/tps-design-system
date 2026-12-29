import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { DataTable, type ColumnDef } from "@/components/ui/data-table"

type Order = { id: string; customer: string; status: "Paid" | "Waiting"; total: number }

const customers = ["Ana Kovač", "John Doe", "Sun Li", "Maria Rossi", "Omar Haddad", "Eva Novak", "Tom Berg"]
const orders: Order[] = customers.map((customer, index) => ({
  id: `A-${101 + index}`,
  customer,
  status: index % 3 ? "Paid" : "Waiting",
  total: 40 + ((index * 37) % 90),
}))
const columns: ColumnDef<Order>[] = [
  { accessorKey: "id", header: "Order" },
  { accessorKey: "customer", header: "Customer", enableSorting: true },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.original.status === "Paid" ? "secondary" : "outline"}>{row.original.status}</Badge>
    ),
  },
  {
    accessorKey: "total",
    header: "Total",
    enableSorting: true,
    cell: ({ row }) => `€${row.original.total}`,
  },
]

export default function DataTableDemo() {
  const [chosen, setChosen] = useState<Order[]>([])
  return (
    <div className="flex w-full flex-col gap-8">
      <DataTable
        columns={columns}
        data={orders}
        searchColumn="customer"
        pageSize={4}
        selectable
        onSelectionChange={setChosen}
        emptyMessage="No customer has that name"
      />
      <p className="text-sm">Chosen orders: {chosen.map((order) => order.id).join(", ") || "none"}</p>
      <DataTable columns={columns} data={[]} />
    </div>
  )
}
