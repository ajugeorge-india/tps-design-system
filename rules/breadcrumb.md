---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: ca536a9d074682c3
sourceHash: cae55e261d34f113
---

# breadcrumb

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows the path from the top of the product to the current page. It tells people where they are and
lets them go up.

## Usage

### When to use

- Pages that are three or more levels deep.
- Places where people often arrive from a search or a shared link.

### When not to use

- For a product with one or two levels. The navigation is enough.
- For the steps of a task. A breadcrumb shows places, not progress.
- As the only navigation.

## States

| State | What people see | How to set it |
|---|---|---|
| Link | Quiet text that gets darker on hover | `BreadcrumbLink` |
| Current page | Normal text that cannot be pressed | `BreadcrumbPage` |
| Shortened | Three dots in place of the middle levels | `BreadcrumbEllipsis` |

## Import

```tsx
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "@/components/ui/breadcrumb"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--muted-foreground`, `--text-sm`.

## Rules

- **BC1** **Must:** Put `BreadcrumbItem` and `BreadcrumbSeparator` side by side in `BreadcrumbList`. Do not put a separator inside an item.
- **BC2** **Must:** End with the current page in `BreadcrumbPage`. It is not a link.
- **BC3** **Must:** Use the same names as the titles of the pages.
- **BC4** **Advice:** Shorten the path when it has more than four levels. Keep the first and the last two.

## Accessibility

- The breadcrumb is a navigation landmark, and the current page is marked for screen readers. Both are built in.

## Correct example

```tsx
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

export default function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects/northwind">Northwind</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Invoices</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

## Incorrect example

Separators typed by hand, and a link to the page that is already open:

```tsx
<Breadcrumb>
  <BreadcrumbLink href="/projects">Projects</BreadcrumbLink> /
  <BreadcrumbLink href="/projects/invoices">Invoices</BreadcrumbLink>
</Breadcrumb>
```

Use the list, items, and separators, and put the last level in `BreadcrumbPage`.
