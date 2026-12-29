---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 7bfba01b89fdb364
sourceHash: bb96476e70fa6df8
---

# date-picker

## Status

Approved by the product owner on 2026-12-29.

## Summary

Opens a calendar from a button, so people can choose a date or a range without typing.

Use `DatePicker` for one day, and `DateRangePicker` for a start and an end.

## Usage

### When to use

- A date in a form that is near today, such as a delivery date.
- A range for a report or a booking.

### When not to use

- For a date far in the past, such as a birthday. Use three fields or an `input`.
- When the calendar should always be visible. Use `calendar`.
- For a time. This picks days only.

## States

| State | What people see | How to set it |
|---|---|---|
| Empty | A calendar icon and "Pick a date" in quiet text | `value={undefined}` |
| Chosen | The date, such as "Jun 12, 2026" | `value` and `onValueChange` |
| Open | The calendar below the button | Built in |
| Disabled | Half transparent | `disabled`, with `data-disabled` on `Field` |
| Invalid | A red edge and ring | `aria-invalid`, with `data-invalid` on `Field` |

## Import

```tsx
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"
```

## Variants and sizes

None.

## Tokens used

`--muted-foreground`.

## Rules

- **DP1** **Must:** Keep the value in state, and pass both `value` and `onValueChange`. The component does not keep it by itself.
- **DP2** **Must:** Put it in a `Field`, with the `id` on the picker and `htmlFor` on `FieldLabel`.
- **DP3** **Must:** Limit the days with `min` and `max`, and say the limits in `FieldDescription`.
- **DP4** **Must:** Expect `undefined` in `onValueChange`. People can press the chosen day again to clear it.
- **DP5** **Advice:** Store the date without a time, because the chosen day starts at midnight in the person's own time zone.

## Accessibility

- When it opens, focus moves to the chosen day or the first day that can be picked. The arrow keys move, Enter picks, and Escape closes it.
- Screen readers hear the label first, and then the chosen date.

## Correct example

```tsx
import { useState } from "react"
import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

export default function Example() {
  const [day, setDay] = useState<Date | undefined>()
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="delivery">Delivery date</FieldLabel>
      <DatePicker id="delivery" value={day} onValueChange={setDay} min={new Date()} aria-describedby="delivery-help" />
      <FieldDescription id="delivery-help">We deliver from today on.</FieldDescription>
    </Field>
  )
}
```

## Incorrect example

A picker that forgets the choice and has no label:

```tsx
<DatePicker value={undefined} onValueChange={() => {}} placeholder="Delivery date" />
```

Keep the value in state, and name the field with `FieldLabel`, not with the placeholder.
