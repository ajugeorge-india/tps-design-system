---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# popover

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Opens a small panel beside a button, for a short task or a few settings. The page stays usable
behind it.

## Usage

### When to use

- A few fields that belong to one thing, such as the size of a layer.
- Filters for a list.

### When not to use

- For a list of actions. Use `dropdown-menu`.
- For a hint. Use `tooltip`.
- For a task that needs full attention. Use `dialog`.

## States

| State | What people see | How to set it |
|---|---|---|
| Closed | Only the button | The starting state |
| Open | The panel beside the button | `PopoverTrigger`, or `open` on `Popover` |

## Import

```tsx
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted-foreground`, `--radius-lg`, `--text-sm`, `--shadow-md`, `--border-width`.

## Rules

- **PO1** **Proposed must:** Open it with `<PopoverTrigger render={<Button variant="outline" />}>`. Do not put a `Button` inside the trigger.
- **PO2** **Proposed must:** Include `PopoverTitle`, which names the panel for screen readers.
- **PO3** **Proposed must:** Do not open a popover from inside another one.
- **PO4** **Proposed must:** Apply small changes at once, or show a button that applies them. Do not lose them when it closes.
- **PO5** **Advice:** Set `align="start"` so that the panel lines up with the button.
- **PO6** **Advice:** Keep it to about four fields.

## Accessibility

- Focus moves into the panel and returns to the button. Escape and a click outside close it. All of this is built in.

## Correct example

```tsx
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Change size</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Size</PopoverTitle>
          <PopoverDescription>Set the width of the layer.</PopoverDescription>
        </PopoverHeader>
        <Field>
          <FieldLabel htmlFor="layer-width">Width</FieldLabel>
          <Input id="layer-width" defaultValue="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  )
}
```

## Incorrect example

A button in a button, and a panel without a name:

```tsx
<Popover>
  <PopoverTrigger><Button>Change size</Button></PopoverTrigger>
  <PopoverContent><Input /></PopoverContent>
</Popover>
```

Use `render` on the trigger, add `PopoverTitle`, and label the field.
