---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# toggle

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

A button that stays pressed. It turns one view option or one format on and off.

Use `default` in toolbars, and `outline` when it stands alone. The sizes `sm`, `default`, and `lg`
match those of `button`.

## Usage

### When to use

- Bold in a text editor.
- An option for a view, such as "Show grid".

### When not to use

- For a setting that is saved. Use `switch`.
- For several toggles that belong together. Use `toggle-group`.
- For an action that happens once. Use `button`.

## States

| State | What people see | How to set it |
|---|---|---|
| Off | Like a quiet button | The starting state |
| On | A quiet filled surface | `pressed` with `onPressedChange`, or `defaultPressed` |
| Focused | A ring | Built in |
| Disabled | Half transparent | `disabled` |

## Import

```tsx
import { Toggle, toggleVariants } from "@/components/ui/toggle"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Toggle` | `variant` | `default` (default), `outline` |
| `Toggle` | `size` | `default` (default), `sm`, `lg` |

## Tokens used

`--foreground`, `--muted`, `--destructive`, `--input`, `--ring`, `--radius-md`, `--radius-lg`, `--text-sm`, `--border-width`.

## Rules

- **TG1** **Proposed must:** Give a toggle that shows only an icon an `aria-label` that names the option, such as "Bold".
- **TG2** **Proposed must:** Keep the same label in both states. Do not change "Show grid" to "Hide grid".
- **TG3** **Proposed must:** Show the effect at once.
- **TG4** **Advice:** Use it only where people can see the effect. The difference between on and off is small.

## Accessibility

- Enter and Space press it, and screen readers hear whether it is pressed. Both are built in.

## Correct example

```tsx
import { useState } from "react"
import { BoldIcon } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

export default function Example() {
  const [bold, setBold] = useState(false)
  return (
    <Toggle variant="outline" aria-label="Bold" pressed={bold} onPressedChange={setBold}>
      <BoldIcon />
    </Toggle>
  )
}
```

## Incorrect example

A label that changes together with the state:

```tsx
<Toggle pressed={grid}>{grid ? "Hide grid" : "Show grid"}</Toggle>
```

Keep the label "Show grid", and let the pressed state say the rest.
