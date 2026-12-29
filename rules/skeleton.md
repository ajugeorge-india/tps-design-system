---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 11ebee7f094db678
sourceHash: cbf689a86e98253f
---

# skeleton

## Status

Approved by the product owner on 2026-12-29.

## Summary

Holds the place of content that is loading, in the same shape. The page does not jump when the
content arrives.

## Usage

### When to use

- A list, card, or profile whose layout is known.

### When not to use

- For an action that is running. Use the loading state in `button`.
- When nobody knows what will appear. Use `spinner`.
- For a load that takes less than about half a second. Show nothing.

## States

| State | What people see | How to set it |
|---|---|---|
| Loading | Quiet bars that fade in and out | Built in |
| Loaded | The real content | Not built in. Show it in place of the skeleton |

## Import

```tsx
import { Skeleton } from "@/components/ui/skeleton"
```

## Variants and sizes

None.

## Tokens used

`--muted`, `--radius-md`.

## Rules

- **SK1** **Must:** Match the size and place of the real content with classes such as `h-4 w-48` and `size-12 rounded-full`.
- **SK2** **Must:** Put the whole group in one element with `role="status"` and `aria-label="Loading"`.
- **SK3** **Must:** Keep headings and buttons that are already known. Use bars only for what is missing.
- **SK4** **Advice:** Show about as many rows as people will get, up to five.

## Accessibility

- The bars mean nothing to a screen reader. Only the `aria-label` around them is read.

## Correct example

```tsx
import { Skeleton } from "@/components/ui/skeleton"

export default function Example() {
  return (
    <div role="status" aria-label="Loading people" className="flex items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  )
}
```

## Incorrect example

One large block that looks like nothing on the page:

```tsx
<Skeleton className="h-96 w-full" />
```

Draw the shape of the real content, and name the group.
