---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# toggle-group

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

A set of toggles that belong together. People pick one view, or several formats.

Set `multiple` when several can be on. Set `spacing={0}` to join them into one control.

## Usage

### When to use

- Switching between list and grid.
- Text alignment, or bold and italic.

### When not to use

- To choose a value in a form. Use `radio-group` or `select`.
- To switch between pages of content. Use `tabs`.
- For actions. Use `button-group`.

## States

| State | What people see | How to set it |
|---|---|---|
| Off | Like a quiet button | The starting state |
| On | A quiet filled surface | `value` or `defaultValue` on `ToggleGroup`, as a list |
| Focused | A ring | Built in |
| Disabled | Half transparent | `disabled` on `ToggleGroup` or one `ToggleGroupItem` |

## Import

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `ToggleGroup` | `orientation` | `horizontal` (default), `vertical` |

`ToggleGroup` also takes `variant` and `size` from `Toggle`.
`ToggleGroupItem` also takes `variant` and `size` from `Toggle`.

## Tokens used

`--radius-md`, `--radius-lg`, `--border-width`.

## Rules

- **TU1** **Proposed must:** Pass `value` and `defaultValue` as a list, also when only one can be on.
- **TU2** **Proposed must:** Give each `ToggleGroupItem` a `value`, and an `aria-label` if it shows only an icon.
- **TU3** **Proposed must:** Give `ToggleGroup` an `aria-label` that names the choice, such as "View".
- **TU4** **Proposed must:** If one option must always be on, ignore the empty list in `onValueChange`. People can turn off the last one.
- **TU5** **Advice:** Set `variant` and `size` on `ToggleGroup`, not on each item.

## Accessibility

- Tab moves to the group, and the arrow keys move inside it. Both are built in.

## Correct example

```tsx
import { useState } from "react"
import { LayoutGridIcon, ListIcon } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function Example() {
  const [view, setView] = useState("list")
  return (
    <ToggleGroup
      variant="outline"
      spacing={0}
      aria-label="View"
      value={[view]}
      onValueChange={([next]) => next && setView(next)}
    >
      <ToggleGroupItem value="list" aria-label="List">
        <ListIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="grid" aria-label="Grid">
        <LayoutGridIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
```

## Incorrect example

A plain text as value, and icons without names:

```tsx
<ToggleGroup value="list" onValueChange={setView}>
  <ToggleGroupItem value="list"><ListIcon /></ToggleGroupItem>
</ToggleGroup>
```

Pass a list, name the group and each item, and take the first entry in `onValueChange`.
