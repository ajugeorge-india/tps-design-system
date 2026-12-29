---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 5be83bea7cc2107e
sourceHash: c7efda11f91ebb7b
---

# empty

## Status

Approved by the product owner on 2026-12-29.

## Summary

Tells people that there is nothing here yet, and what to do next. It takes the place of a blank page
or list.

Use the `icon` variant of `EmptyMedia` for an icon on a small surface, and `default` for a picture
of your own.

## Usage

### When to use

- A list or page that has no content yet.
- A search or filter without results.

### When not to use

- While content is loading. Use `skeleton` or `spinner`.
- When something failed. Use `alert`, and say how to try again.
- For a small part of a page, such as a card with a few lines. One sentence is enough. In place of a chart or a table, it is right.

## States

| State | What people see | How to set it |
|---|---|---|
| First use | An icon, a title, a sentence, and the button that adds the first item | `EmptyContent` with a `button` |
| No results | A title, and a way to clear the search | `EmptyContent` with an `outline` button |
| With an edge | A dashed edge around the space | `className="border"` on `Empty` |

## Import

```tsx
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
} from "@/components/ui/empty"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `EmptyMedia` | `variant` | `default` (default), `icon` |

## Tokens used

`--foreground`, `--muted`, `--muted-foreground`, `--brand-11`, `--radius-lg`, `--radius-xl`, `--font-heading`, `--text-sm`.

## Rules

- **EM1** **Must:** Say in `EmptyTitle` what is missing, such as "No messages yet".
- **EM2** **Must:** Say in `EmptyDescription` how it gets filled or what to do.
- **EM3** **Must:** If the person can add the first item, put that button in `EmptyContent`.
- **EM4** **Must:** Tell "nothing yet" and "nothing found" apart. The next step is different.
- **EM5** **Advice:** Use one main button at most.

## Accessibility

- `EmptyTitle` is not a heading. If it is the title of the page, put a heading element inside it.
- The icon is decoration. Set `aria-hidden="true"` on it.

## Correct example

```tsx
import { InboxIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function Example() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <InboxIcon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>No messages yet</EmptyTitle>
        <EmptyDescription>Messages from your customers appear here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Write a message</Button>
      </EmptyContent>
    </Empty>
  )
}
```

## Incorrect example

A page that only says that it is empty:

```tsx
<Empty>
  <EmptyTitle>No data</EmptyTitle>
</Empty>
```

Name what is missing, say how it gets filled, and offer the first action.
