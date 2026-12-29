---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 58eeb9af9e1554d4
sourceHash: 25a5508ff0e4aeec
---

# separator

## Status

Approved by the product owner on 2026-12-29.

## Summary

Draws a thin line between two groups of content. It helps people see where one group ends, but every
line also adds clutter, so space comes first.

It is horizontal by default. Use `vertical` between items in a row.

## Usage

### When to use

- Between groups in a long list or settings page, when space alone is not clear.
- Between short facts in one row, such as "12 files" and "Updated today".

### When not to use

- Between fields in a form. Use `FieldSeparator`. It can also hold a word, such as "or".
- Between separate things. Use `card`.
- Between every item of a list. Use space, or `ItemSeparator` in an `ItemGroup`.
- In place of space. A line does not add room around the content.

## States

| State | What people see | How to set it |
|---|---|---|
| Horizontal | A line across the full width | Nothing to do |
| Vertical | A line as high as the row | `orientation="vertical"` |
| With a word | A word in the middle of the line | Not available. Use `FieldSeparator` in a form |

## Import

```tsx
import { Separator } from "@/components/ui/separator"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Separator` | `orientation` | `horizontal` (default), `vertical` |

## Tokens used

`--border`.

## Rules

- **P1** **Must:** Use `Separator` for a dividing line, not a border on another element.
- **P2** **Must:** Between fields in a `FieldGroup`, use `FieldSeparator`.
- **P3** **Must:** A vertical separator needs a parent that is `flex` with a set height, such as `h-5`. Otherwise it cannot be seen.
- **P4** **Must:** Do not put one directly above `CardFooter` or `DialogFooter`. They already have a line.
- **P5** **Advice:** Try more space first. Use a line only when space is not enough.

## Accessibility

- It is announced as a separator. If it is only decoration, add `aria-hidden="true"`.

## Correct example

```tsx
import { Separator } from "@/components/ui/separator"

export default function Example() {
  return (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>12 files</span>
      <Separator orientation="vertical" />
      <span>Updated today</span>
    </div>
  )
}
```

## Incorrect example

A border used as a dividing line:

```tsx
<div className="border-b pb-4" />
```

Use `<Separator />`, with a `gap` on the parent for the space.
