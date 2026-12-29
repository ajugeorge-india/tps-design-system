---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# input-group

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Adds text, icons, or buttons to an input, inside the same box.

`align` sets the place: `inline-start` and `inline-end` in the same line, `block-start` and
`block-end` above and below a text area.

## Usage

### When to use

- A search box with an icon.
- A unit or a fixed part, such as "€" or "example.com/".
- A button that acts on the text, such as copy or show password.
- A message box with a Send button.

### When not to use

- For a label. Use `FieldLabel` from `field`.
- For a button that sends the whole form. Put it below the fields.

## States

| State | What people see | How to set it |
|---|---|---|
| Focused | One ring around the whole group | Built in |
| Invalid | A red edge around the whole group | `aria-invalid` on `InputGroupInput` |
| Disabled | The input cannot be used | `disabled` on `InputGroupInput` and on each `InputGroupButton` |

## Import

```tsx
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
} from "@/components/ui/input-group"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `InputGroupAddon` | `align` | `inline-start` (default), `inline-end`, `block-start`, `block-end` |
| `InputGroupButton` | `size` | `xs` (default), `sm`, `icon-xs`, `icon-sm` |
| `InputGroupButton` | `type` | `button` (default), `submit`, `reset` |

`InputGroupButton` also takes `variant` from `Button`.

## Tokens used

`--muted-foreground`, `--destructive`, `--input`, `--ring`, `--radius`, `--radius-lg`, `--text-sm`, `--border-width`.

## Rules

- **IG1** **Proposed must:** Use `InputGroupInput` or `InputGroupTextarea` inside, not `Input` or `Textarea`. The others draw a second edge.
- **IG2** **Proposed must:** Use `InputGroupButton` inside, not `Button`. Set its `type` to `submit` when it sends the form. Otherwise it is a normal button.
- **IG3** **Proposed must:** Give a button that shows only an icon an `aria-label`.
- **IG4** **Proposed must:** Put text such as "€" in `InputGroupText`.
- **IG5** **Advice:** Use one addition on each side at most.

## Accessibility

- The label must name the input. The text in the group is not read as part of it, so mention a unit in the label or in `FieldDescription`.

## Correct example

```tsx
import { Field, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group"

export default function Example() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="price">Price in euros</FieldLabel>
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupText>€</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput id="price" inputMode="decimal" placeholder="0.00" />
      </InputGroup>
    </Field>
  )
}
```

## Incorrect example

The normal parts inside a group, which draws edges inside edges:

```tsx
<InputGroup>
  <Input />
  <Button><CopyIcon /></Button>
</InputGroup>
```

Use `InputGroupInput`, and put an `InputGroupButton` with an `aria-label` in an `InputGroupAddon`.
