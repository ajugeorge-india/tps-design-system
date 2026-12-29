---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# button-group

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Joins related buttons or inputs into one control. Their edges touch, so people see that they belong
together.

Use `horizontal` in most places, and `vertical` for a narrow tool strip.

## Usage

### When to use

- Two to five actions on the same thing, such as zoom in and zoom out.
- A main action with a menu of variations beside it.
- An input joined to a button or a fixed text.

### When not to use

- To choose one option that stays selected. Use `toggle-group`.
- For Save and Cancel. Leave space between them.
- For actions that have nothing to do with each other.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | Buttons that share their edges | Nothing to do |
| Focused | The ring of the focused button is drawn above the others | Built in |
| Disabled | Only the buttons that are disabled | `disabled` on each `Button` |

## Import

```tsx
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
} from "@/components/ui/button-group"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `ButtonGroup` | `orientation` | `horizontal` (default), `vertical` |

`ButtonGroupSeparator` also takes `orientation` from `Separator`.

## Tokens used

`--muted`, `--input`, `--radius-lg`, `--text-sm`, `--border-width`.

## Rules

- **BG1** **Proposed must:** Give `ButtonGroup` an `aria-label` that names the group, such as "Zoom".
- **BG2** **Proposed must:** Use the same `variant` and `size` for all buttons in a group.
- **BG3** **Proposed must:** Between buttons without an edge, such as `secondary`, add `ButtonGroupSeparator`.
- **BG4** **Proposed must:** Put fixed text in `ButtonGroupText`, not in a disabled button.
- **BG5** **Advice:** Use `outline` for groups of equal actions.

## Accessibility

- Each button is its own stop for the Tab key.
- The group is announced with its name when someone enters it.

## Correct example

```tsx
import { MinusIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function Example() {
  return (
    <ButtonGroup aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <MinusIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <PlusIcon />
      </Button>
    </ButtonGroup>
  )
}
```

## Incorrect example

A group without a name, with two different looks:

```tsx
<ButtonGroup>
  <Button>Save</Button>
  <Button variant="ghost">Cancel</Button>
</ButtonGroup>
```

Leave Save and Cancel apart. Group only equal actions, and name the group.
