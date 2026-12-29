---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 0680fed300d16dc3
sourceHash: ccb5e5bd39d6beed
---

# checkbox

## Status

Approved by the product owner on 2026-12-29.

## Summary

Turns one option on or off, or picks several from a list. The choice counts when the form is sent.

## Usage

### When to use

- Agreeing to something, such as terms.
- Picking any number of options from a short list.
- Selecting rows in a table.

### When not to use

- For a setting that works at once. Use `switch`.
- To pick exactly one option. Use `radio-group` or `select`.
- For more than about seven options. Use `combobox` with `multiple`.

## States

| State | What people see | How to set it |
|---|---|---|
| Off | An empty box | The starting state |
| On | A check on the main color | `checked`, or `defaultChecked` |
| Partly on | A check without the colored surface, read out as "mixed" | `indeterminate`, for a box that stands for several others |
| Focused | A ring around the box | Built in |
| Disabled | Half transparent | `disabled`, with `data-disabled` on `Field` |
| Invalid | A red edge and ring | `aria-invalid`, with `data-invalid` on `Field` |

## Import

```tsx
import { Checkbox } from "@/components/ui/checkbox"
```

## Variants and sizes

None.

## Tokens used

`--primary`, `--primary-foreground`, `--destructive`, `--input`, `--ring`, `--radius`, `--border-width`.

## Rules

- **CB1** **Must:** Put each checkbox in a `Field` with `orientation="horizontal"`, with the checkbox first and `FieldLabel` after it.
- **CB2** **Must:** Read the value with `onCheckedChange`, which gives true or false. There is no `onChange` with an event.
- **CB3** **Must:** Put a list of checkboxes in a `FieldSet` with a `FieldLegend` that asks the question.
- **CB4** **Must:** Write the label so that a check means yes. Do not write "Do not send me news".
- **CB5** **Advice:** Leave everything off at first, unless most people want it on. Never preselect an agreement.

## Accessibility

- Space turns it on and off. Pressing the label does the same.
- In a table, give each checkbox an `aria-label` that names the row.

## Correct example

```tsx
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"

export default function Example() {
  return (
    <FieldSet className="max-w-xs">
      <FieldLegend variant="label">Send me news about</FieldLegend>
      <Field orientation="horizontal">
        <Checkbox id="news-products" name="products" defaultChecked />
        <FieldLabel htmlFor="news-products">New products</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="news-events" name="events" />
        <FieldLabel htmlFor="news-events">Events</FieldLabel>
      </Field>
    </FieldSet>
  )
}
```

## Incorrect example

A label that is not joined to the box, and a question asked backwards:

```tsx
<div>
  <Checkbox onChange={(event) => setNews(event.target.checked)} /> Do not send me news
</div>
```

Use `Field` and `FieldLabel` with `htmlFor`, ask it the other way around, and use `onCheckedChange`.
