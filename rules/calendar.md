---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# calendar

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows a month in which people pick a day or a range of days. It helps when the day of the week or
the distance between dates matters.

Set `mode` to `single`, `range`, or `multiple`. Set `captionLayout="dropdown"` when people need to
jump to another year.

## Usage

### When to use

- A booking page where the calendar stays visible.
- Picking a range, such as the days of a trip.

### When not to use

- In a form. Use `date-picker`, which opens this calendar from a button.
- For a date that people know by heart, such as a birthday. Use `input`.
- To show events or a schedule. This calendar only picks dates.

## States

| State | What people see | How to set it |
|---|---|---|
| Today | A quiet surface behind the day | Built in |
| Selected | The day in the main color. In a range, the days between are quiet | `selected` and `onSelect` |
| Disabled day | A faded day that cannot be picked | `disabled`, such as `{ before: new Date() }` |
| Days of other months | Quiet numbers | Built in. `showOutsideDays={false}` hides them |

## Import

```tsx
import { Calendar, CalendarDayButton } from "@/components/ui/calendar"
```

## Variants and sizes

None.

## Tokens used

`--background`, `--foreground`, `--popover`, `--primary`, `--primary-foreground`, `--muted`, `--muted-foreground`, `--ring`, `--radius-md`, `--text-xs`, `--text-sm`.

## Rules

- **CA1** **Proposed must:** Set `mode`, `selected`, and `onSelect` together, and keep the value in state.
- **CA2** **Proposed must:** Turn off days that cannot be picked with `disabled`. Do not wait for an error after the choice.
- **CA3** **Proposed must:** Say near the calendar which days can be picked, if some cannot.
- **CA4** **Advice:** Set `defaultMonth` to the month people most likely need.
- **CA5** **Advice:** Give it an edge with `className="rounded-lg border"` when it stands alone on a page.

## Accessibility

- The arrow keys move between days, Page Up and Page Down between months, and Enter picks a day. All of this is built in.
- Each day is read out in full, such as "Friday, June 12th, 2026".

## Correct example

```tsx
import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"

export default function Example() {
  const [day, setDay] = useState<Date | undefined>()
  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-medium">Pick a delivery day</h2>
      <Calendar
        mode="single"
        selected={day}
        onSelect={setDay}
        disabled={{ dayOfWeek: [0, 6] }}
        className="self-start rounded-lg border"
      />
      <p className="text-sm text-muted-foreground">We deliver from Monday to Friday.</p>
    </div>
  )
}
```

## Incorrect example

A calendar that does not keep the choice:

```tsx
<Calendar disabled={{ dayOfWeek: [0, 6] }} />
```

Add `mode`, `selected`, and `onSelect`, and explain which days are off.
