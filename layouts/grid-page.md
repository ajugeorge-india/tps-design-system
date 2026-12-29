# Grid Page

Page template. In the words of the designers, it is for:

> A list where it shows data grid.

## When to use it

> For showing records

## Places to fill

| Place | What goes there |
|---|---|
| `title` | What the records are. |
| `count` | How many there are. |
| `actions` | The main action. |
| `overview` | Key numbers, shown when opened. |
| `table` | The records. Each row ends with a button that opens the record, and a menu with its other actions: Create, Print, Edit, Add notes, Inactivate, and Delete. |

A place that you leave out shows its example, which is not real content.

## How to use it

Take the app shell from the product's own copy of it.

```tsx
import { GridPageLayout } from "@/layouts/grid-page"
// AppShellLayout comes from the product's own copy.

<AppShellLayout>
  <GridPageLayout title={...} count={...} />
</AppShellLayout>
```

## Components in it

Read their rules before you fill a place: [badge](../rules/badge.md), [button](../rules/button.md), [checkbox](../rules/checkbox.md), [collapsible](../rules/collapsible.md), [dropdown-menu](../rules/dropdown-menu.md), [input-group](../rules/input-group.md), [pagination](../rules/pagination.md), [select](../rules/select.md), [table](../rules/table.md).

## Different from the design

- The green Active status is gray, because this design system has no color for success.
- The button that jumps to the last page is left out.
- Searching, sorting, and changing pages need code.
- The design does not show what is under Create in the menu of a row. A placeholder stands there.
- A line separates Delete from the other actions, as the rules of this design system ask.
- The two buttons at the end of a row always show. In the design they show on the marked row only, which does not work on a touch screen.
- The design shows Inactivate on every row. A record that is inactive already needs Activate instead.
