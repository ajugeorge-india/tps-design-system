import type { ReactNode } from "react"
import {
  ArrowUpRightIcon,
  BanIcon,
  CalendarIcon,
  ChevronRightIcon,
  Columns3Icon,
  EllipsisVerticalIcon,
  FileTextIcon,
  FilterIcon,
  NotebookPenIcon,
  PanelsTopLeftIcon,
  PencilIcon,
  PlusIcon,
  PrinterIcon,
  RotateCwIcon,
  SearchIcon,
  Trash2Icon,
  UploadIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

/** Example data. A page brings its own. */
const rows = [
  {
    "id": "1",
    "date": "09/04/2025",
    "name": "Moreau, Ines",
    "note": "yes",
    "email": "ines@example.com",
    "items": "",
    "phone": "+1 (555) 010-2000",
    "active": "yes",
    "nickname": "Ines"
  },
  {
    "id": "2",
    "date": "09/05/2025",
    "name": "Aydin, Tarik",
    "note": "",
    "email": "tarik@example.com",
    "items": "",
    "phone": "+1 (555) 010-2037",
    "active": "",
    "nickname": "-"
  },
  {
    "id": "3",
    "date": "09/06/2025",
    "name": "Fischer, Lena",
    "note": "yes",
    "email": "lena@example.com",
    "items": "",
    "phone": "+1 (555) 010-2074",
    "active": "",
    "nickname": "Lena"
  },
  {
    "id": "4",
    "date": "09/07/2025",
    "name": "Haddad, Noor",
    "note": "",
    "email": "noor@example.com",
    "items": "4",
    "phone": "+1 (555) 010-2111",
    "active": "yes",
    "nickname": "-"
  },
  {
    "id": "5",
    "date": "09/08/2025",
    "name": "Larsen, Emil",
    "note": "yes",
    "email": "emil@example.com",
    "items": "3",
    "phone": "+1 (555) 010-2148",
    "active": "yes",
    "nickname": "Emil"
  },
  {
    "id": "6",
    "date": "09/09/2025",
    "name": "Conti, Chiara",
    "note": "",
    "email": "chiara@example.com",
    "items": "",
    "phone": "+1 (555) 010-2185",
    "active": "yes",
    "nickname": "-"
  },
  {
    "id": "7",
    "date": "09/10/2025",
    "name": "Ruiz, Mateo",
    "note": "yes",
    "email": "mateo@example.com",
    "items": "",
    "phone": "+1 (555) 010-2222",
    "active": "yes",
    "nickname": "Mateo"
  },
  {
    "id": "8",
    "date": "09/11/2025",
    "name": "Mori, Aiko",
    "note": "",
    "email": "aiko@example.com",
    "items": "",
    "phone": "+1 (555) 010-2259",
    "active": "yes",
    "nickname": "-"
  },
  {
    "id": "9",
    "date": "09/12/2025",
    "name": "Price, Owen",
    "note": "yes",
    "email": "owen@example.com",
    "items": "",
    "phone": "+1 (555) 010-2296",
    "active": "yes",
    "nickname": "Owen"
  },
  {
    "id": "10",
    "date": "09/13/2025",
    "name": "Lind, Greta",
    "note": "",
    "email": "greta@example.com",
    "items": "6",
    "phone": "+1 (555) 010-2333",
    "active": "yes",
    "nickname": "-"
  },
  {
    "id": "11",
    "date": "09/14/2025",
    "name": "Okoro, Samuel",
    "note": "yes",
    "email": "samuel@example.com",
    "items": "4",
    "phone": "+1 (555) 010-2370",
    "active": "yes",
    "nickname": "Samuel"
  },
  {
    "id": "12",
    "date": "09/15/2025",
    "name": "Kovac, Ana",
    "note": "",
    "email": "ana@example.com",
    "items": "",
    "phone": "+1 (555) 010-2407",
    "active": "yes",
    "nickname": "-"
  },
  {
    "id": "13",
    "date": "09/16/2025",
    "name": "Silva, Rui",
    "note": "yes",
    "email": "rui@example.com",
    "items": "",
    "phone": "+1 (555) 010-2444",
    "active": "yes",
    "nickname": "Rui"
  },
  {
    "id": "14",
    "date": "09/17/2025",
    "name": "Novak, Petra",
    "note": "",
    "email": "petra@example.com",
    "items": "",
    "phone": "+1 (555) 010-2481",
    "active": "yes",
    "nickname": "-"
  }
]

interface GridPageLayoutProps {
  /** What the records are. */
  title?: ReactNode
  /** How many there are. */
  count?: ReactNode
  /** The main action. */
  actions?: ReactNode
  /** Key numbers, shown when opened. */
  overview?: ReactNode
  /** The records. Each row ends with a button that opens the record, and a menu with its other actions: Create, Print, Edit, Add notes, Inactivate, and Delete. */
  table?: ReactNode
}

/** A list where it shows data grid. */
export function GridPageLayout({ title, count, actions, overview, table }: GridPageLayoutProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-col gap-3 p-4 pb-2">
        <div className="flex items-center gap-2">
          <h1 className="font-heading text-2xl font-semibold">
            {title ?? (
              <>
                Customers
              </>
            )}
          </h1>
          <Badge variant="secondary">
            {count ?? (
              <>
                120
              </>
            )}
          </Badge>
          <div className="ml-auto flex gap-2">
            {actions ?? (
              <Button>
                <PlusIcon data-icon="inline-start" />
                Add customer
              </Button>
            )}
          </div>
        </div>
        <Collapsible className="rounded-lg border px-2 py-1">
          <CollapsibleTrigger
            render={<Button variant="ghost" size="sm" className="group text-(--brand-11)" />}
          >
            <ChevronRightIcon data-icon="inline-start" className="group-data-panel-open:rotate-90" />
            Overview
          </CollapsibleTrigger>
          <CollapsibleContent className="p-2">
            {overview ?? (
              <p className="text-sm text-muted-foreground">Key numbers about these records.</p>
            )}
          </CollapsibleContent>
        </Collapsible>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" aria-label="Load again">
            <RotateCwIcon />
          </Button>
          <div className="ml-auto flex gap-1">
            <Button variant="ghost" size="icon-sm" aria-label="Choose columns">
              <Columns3Icon />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Save this view">
              <PanelsTopLeftIcon />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Export">
              <UploadIcon />
            </Button>
          </div>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto border-t">
        {table ?? (
          <Table aria-label="Customers">
            <TableHeader>
              <TableRow className="bg-muted">
                <TableHead className="pl-4">
                  <Checkbox aria-label="Select all rows on this page" />
                </TableHead>
                <TableHead className="border-r">
                  <div className="flex items-center justify-between gap-2">
                    Name
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-xs" />}
                        aria-label="Options for Name"
                      >
                        <EllipsisVerticalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Sort from A to Z</DropdownMenuItem>
                          <DropdownMenuItem>Sort from Z to A</DropdownMenuItem>
                          <DropdownMenuItem>Hide column</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableHead>
                <TableHead className="border-r">
                  <div className="flex items-center justify-between gap-2">
                    Phone
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-xs" />}
                        aria-label="Options for Phone"
                      >
                        <EllipsisVerticalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Sort from A to Z</DropdownMenuItem>
                          <DropdownMenuItem>Sort from Z to A</DropdownMenuItem>
                          <DropdownMenuItem>Hide column</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableHead>
                <TableHead className="border-r">
                  <div className="flex items-center justify-between gap-2">
                    Email
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-xs" />}
                        aria-label="Options for Email"
                      >
                        <EllipsisVerticalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Sort from A to Z</DropdownMenuItem>
                          <DropdownMenuItem>Sort from Z to A</DropdownMenuItem>
                          <DropdownMenuItem>Hide column</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableHead>
                <TableHead className="border-r">
                  <div className="flex items-center justify-between gap-2">
                    Reserved items
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-xs" />}
                        aria-label="Options for Reserved items"
                      >
                        <EllipsisVerticalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Sort from A to Z</DropdownMenuItem>
                          <DropdownMenuItem>Sort from Z to A</DropdownMenuItem>
                          <DropdownMenuItem>Hide column</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableHead>
                <TableHead className="border-r">
                  <div className="flex items-center justify-between gap-2">
                    Nickname
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-xs" />}
                        aria-label="Options for Nickname"
                      >
                        <EllipsisVerticalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Sort from A to Z</DropdownMenuItem>
                          <DropdownMenuItem>Sort from Z to A</DropdownMenuItem>
                          <DropdownMenuItem>Hide column</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableHead>
                <TableHead className="border-r">
                  <div className="flex items-center justify-between gap-2">
                    Last purchase
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-xs" />}
                        aria-label="Options for Last purchase"
                      >
                        <EllipsisVerticalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Sort from A to Z</DropdownMenuItem>
                          <DropdownMenuItem>Sort from Z to A</DropdownMenuItem>
                          <DropdownMenuItem>Hide column</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableHead>
                <TableHead className="border-r">
                  <div className="flex items-center justify-between gap-2">
                    Status
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-xs" />}
                        aria-label="Options for Status"
                      >
                        <EllipsisVerticalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Sort from A to Z</DropdownMenuItem>
                          <DropdownMenuItem>Sort from Z to A</DropdownMenuItem>
                          <DropdownMenuItem>Hide column</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
              <TableRow>
                <TableHead />
                <TableHead className="border-r">
                  <Select
                    items={[{"value":"all","label":"All"},{"value":"with notes","label":"With notes"}]}
                    defaultValue="all"
                  >
                    <SelectTrigger aria-label="Filter name" className="w-full border-transparent">
                      <FilterIcon />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="with notes">With notes</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </TableHead>
                <TableHead className="border-r">
                  <InputGroup className="border-transparent shadow-none">
                    <InputGroupAddon align="inline-start">
                      <SearchIcon />
                    </InputGroupAddon>
                    <InputGroupInput aria-label="Search phone" />
                  </InputGroup>
                </TableHead>
                <TableHead className="border-r">
                  <InputGroup className="border-transparent shadow-none">
                    <InputGroupAddon align="inline-start">
                      <SearchIcon />
                    </InputGroupAddon>
                    <InputGroupInput aria-label="Search email" />
                  </InputGroup>
                </TableHead>
                <TableHead className="border-r">
                  <InputGroup className="border-transparent shadow-none">
                    <InputGroupAddon align="inline-start">
                      <SearchIcon />
                    </InputGroupAddon>
                    <InputGroupInput aria-label="Search reserved items" />
                  </InputGroup>
                </TableHead>
                <TableHead className="border-r">
                  <InputGroup className="border-transparent shadow-none">
                    <InputGroupAddon align="inline-start">
                      <SearchIcon />
                    </InputGroupAddon>
                    <InputGroupInput aria-label="Search nickname" />
                  </InputGroup>
                </TableHead>
                <TableHead className="border-r">
                  <InputGroup className="border-transparent shadow-none">
                    <InputGroupInput
                      placeholder="MM/DD/YYYY"
                      aria-label="Date of the last purchase"
                    />
                    <InputGroupAddon align="inline-end">
                      <CalendarIcon />
                    </InputGroupAddon>
                  </InputGroup>
                </TableHead>
                <TableHead className="border-r">
                  <Select
                    items={[{"value":"all","label":"All"},{"value":"active","label":"Active"},{"value":"inactive","label":"Inactive"}]}
                    defaultValue="all"
                  >
                    <SelectTrigger aria-label="Filter status" className="w-full border-transparent">
                      <FilterIcon />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={`${row.id}`}>
                  <TableCell className="py-1 pl-4">
                    <Checkbox aria-label={`Select ${row.name}`} />
                  </TableCell>
                  <TableCell className="border-r py-1">
                    <div className="flex h-7 items-center justify-between gap-2">
                      {row.name}
                      {row.note ? (
                        <Button
                          variant="outline"
                          size="icon-xs"
                          aria-label={`Open the note about ${row.name}`}
                        >
                          <FileTextIcon />
                        </Button>
                      ) : null}
                    </div>
                  </TableCell>
                  <TableCell className="border-r py-1">{row.phone}</TableCell>
                  <TableCell className="border-r py-1">{row.email}</TableCell>
                  <TableCell className="border-r py-1">
                    {row.items ? (
                      <Button variant="outline" size="xs">
                        {row.items}
                        {" items"}
                      </Button>
                    ) : null}
                    {!row.items ? (
                      <span className="text-muted-foreground">-</span>
                    ) : null}
                  </TableCell>
                  <TableCell className="border-r py-1">{row.nickname}</TableCell>
                  <TableCell className="border-r py-1">{row.date}</TableCell>
                  <TableCell className="border-r py-1">
                    {row.active ? (
                      <Badge variant="secondary">Active</Badge>
                    ) : null}
                    {!row.active ? (
                      <Badge variant="outline">Inactive</Badge>
                    ) : null}
                  </TableCell>
                  <TableCell className="py-1">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon-xs" aria-label={`Open ${row.name}`}>
                        <ArrowUpRightIcon />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={<Button variant="ghost" size="icon-xs" />}
                          aria-label={`Actions for ${row.name}`}
                        >
                          <EllipsisVerticalIcon />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                          <DropdownMenuGroup>
                            <DropdownMenuSub>
                              <DropdownMenuSubTrigger>
                                <PlusIcon />
                                Create
                              </DropdownMenuSubTrigger>
                              <DropdownMenuSubContent>
                                <DropdownMenuItem>[What can be created]</DropdownMenuItem>
                              </DropdownMenuSubContent>
                            </DropdownMenuSub>
                            <DropdownMenuItem>
                              <PrinterIcon />
                              Print customer details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <PencilIcon />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <NotebookPenIcon />
                              Add notes
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <BanIcon />
                              Inactivate
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />
                          <DropdownMenuGroup>
                            <DropdownMenuItem variant="destructive">
                              <Trash2Icon />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t px-4 py-2 text-sm">
        <Pagination className="mx-0 w-auto">
          <PaginationContent className="gap-1.5">
            <PaginationItem>
              <PaginationPrevious href="#" text="" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" aria-label="Page 1" isActive>1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" aria-label="Page 2">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" aria-label="Page 3">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" aria-label="Page 10">10</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" text="" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        <div className="flex items-center gap-2 max-md:hidden">
          <span id="page-size">Items per page</span>
          <Select
            items={[{"value":"25","label":"25"},{"value":"50","label":"50"}]}
            defaultValue="50"
          >
            <SelectTrigger size="sm" aria-labelledby="page-size">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <p className="ml-auto text-muted-foreground">1 to 14 of 120 items</p>
      </div>
    </div>
  )
}
