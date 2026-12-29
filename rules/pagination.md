---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 75df524bdb7d986f
sourceHash: 03c355b799327739
---

# pagination

## Status

Approved by the product owner on 2026-12-29.

## Summary

Links to the pages of a long list. People can go to the next page, or jump to one they remember.

## Usage

### When to use

- Search results or an archive, where each page has its own address.

### When not to use

- In a table that is already loaded. `data-table` has its own page buttons.
- For the steps of a task. Use buttons for Back and Next.
- For a list with only one page. Show nothing.

## States

| State | What people see | How to set it |
|---|---|---|
| Page | A number | `PaginationLink` |
| Current page | A number with an edge | `isActive` |
| Left-out pages | Three dots | `PaginationEllipsis` |
| First or last page | No link to go further | Not built in. Leave out `PaginationPrevious` or `PaginationNext` |

## Import

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
```

## Variants and sizes

`PaginationLink` also takes `size` from `Button`.

## Tokens used

None of its own.

## Rules

- **PG1** **Must:** Give every link a real `href`, so that a page can be shared and opened in a new tab.
- **PG2** **Must:** Set `isActive` on the current page only.
- **PG3** **Must:** Give each number an `aria-label`, such as "Page 2".
- **PG4** **Must:** Leave out `PaginationPrevious` on the first page and `PaginationNext` on the last.
- **PG5** **Advice:** Show the first page, the last page, and one page on each side of the current one.

## Accessibility

- It is a navigation landmark, and the current page is marked for screen readers. Both are built in.

## Correct example

```tsx
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

export default function Example() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="?page=1" />
        </PaginationItem>
        {[1, 2, 3].map((page) => (
          <PaginationItem key={page}>
            <PaginationLink href={`?page=${page}`} isActive={page === 2} aria-label={`Page ${page}`}>
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext href="?page=3" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
```

## Incorrect example

Links that go nowhere:

```tsx
<PaginationLink href="#" onClick={() => setPage(2)}>2</PaginationLink>
```

Use the address of the page, and set `isActive` and an `aria-label`.
