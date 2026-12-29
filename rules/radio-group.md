---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 5ae1f51f86aaf8de
sourceHash: 6c0f12475e41b215
---

# radio-group

## Status

Approved by the product owner on 2026-12-29.

## Summary

Picks exactly one option from a short list. All options are visible, so people can compare them.

## Usage

### When to use

- Two to five options that need comparing, such as ways of delivery.
- A choice that matters enough to show every option.

### When not to use

- For more than five options. Use `select`.
- For yes or no. Use `checkbox`, or `switch` for a setting.
- To switch a view. Use `toggle-group` or `tabs`.

## States

| State | What people see | How to set it |
|---|---|---|
| Not chosen | An empty circle | The starting state |
| Chosen | A filled circle in the main color | `value` or `defaultValue` on `RadioGroup` |
| Focused | A ring around the circle | Built in |
| Disabled | Half transparent | `disabled` on one `RadioGroupItem` or on `RadioGroup` |
| Invalid | A red edge and ring | `aria-invalid` on each `RadioGroupItem` |

## Import

```tsx
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
```

## Variants and sizes

None.

## Tokens used

`--primary`, `--primary-foreground`, `--destructive`, `--input`, `--ring`, `--border-width`.

## Rules

- **RG1** **Must:** Put each `RadioGroupItem` in a `Field` with `orientation="horizontal"`, with a `FieldLabel` after it.
- **RG2** **Must:** Name the question with `FieldSet` and `FieldLegend`, and repeat it in `aria-label` on `RadioGroup`.
- **RG3** **Must:** Read the choice with `onValueChange`. There is no `onChange` with an event.
- **RG4** **Must:** If people may choose nothing, add an option for it, such as "No preference". A choice cannot be taken back.
- **RG6** **Must:** To show an error, set `data-invalid` on `FieldSet`, give `FieldError` an `id`, and set `aria-describedby` on `RadioGroup` to that `id`.
- **RG7** **Must:** If a choice is saved at once, set `readOnly` on `RadioGroup` while it is being saved, and go back to the saved choice if that fails. Say "Saved" in the text below `FieldLegend`, so that the page does not move.
- **RG5** **Advice:** Preselect the option that is right for most people, and put it first.

## Accessibility

- Tab moves to the group, and the arrow keys change the choice. Both are built in.

## Correct example

```tsx
import { Field, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function Example() {
  return (
    <FieldSet className="max-w-xs">
      <FieldLegend variant="label">Delivery</FieldLegend>
      <RadioGroup name="delivery" defaultValue="standard" aria-label="Delivery">
        <Field orientation="horizontal">
          <RadioGroupItem value="standard" id="delivery-standard" />
          <FieldLabel htmlFor="delivery-standard">Standard, free</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="express" id="delivery-express" />
          <FieldLabel htmlFor="delivery-express">Express, €9</FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  )
}
```

## Incorrect example

Options without labels, and no question:

```tsx
<RadioGroup onChange={(event) => setDelivery(event.target.value)}>
  <RadioGroupItem value="standard" /> Standard
</RadioGroup>
```

Label each option with `FieldLabel`, name the question, and use `onValueChange`.
