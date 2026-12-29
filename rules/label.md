---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 48b7249559ce9f1c
sourceHash: fa0a8f6ccda33927
---

# label

## Status

Approved by the product owner on 2026-12-29.

## Summary

Names one form control. Clicking it moves focus to the control, or changes it if it is a switch, and
screen readers read it out with the control.

In a form, `FieldLabel` does this job. Use `Label` only for a control that stands alone.

## Usage

### When to use

- A single control outside a form, such as a search box above a list.

### When not to use

- In a form. Use `FieldLabel` from `field`.
- As the name of a section. Use a heading.
- For text that does not belong to a control.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | Medium-weight text | Nothing to do |
| Disabled | Half transparent | Put `className="group"` and `data-disabled="true"` on the element around the label and control. It does not follow the control by itself |
| Invalid | No change | Not available. Use `FieldLabel` in an invalid `Field` |

## Import

```tsx
import { Label } from "@/components/ui/label"
```

## Variants and sizes

None.

## Tokens used

`--text-sm`.

## Rules

- **L1** **Must:** Set `htmlFor` to the `id` of the control.
- **L2** **Must:** Inside a `Field`, use `FieldLabel`, not `Label`.
- **L3** **Must:** Keep the label visible, and next to its control. Do not cut it short to save space.
- **L4** **Advice:** Use a short name in sentence case, without a colon, such as "Search projects".

## Accessibility

- Clicking the label moves focus to the control, or changes it if it is a switch.
- Do not hide the label to save space unless the control has an `aria-label`.

## Correct example

```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Example() {
  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Label htmlFor="project-search">Search projects</Label>
      <Input id="project-search" type="search" />
    </div>
  )
}
```

## Incorrect example

A label that is not joined to anything:

```tsx
<Label>Search:</Label>
<Input />
```

Add an `id` to the input, set `htmlFor` to it, and drop the colon.
