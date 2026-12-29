import { useState } from "react"
import { DatePicker, DateRangePicker, type DateRange } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"

export default function DatePickerDemo() {
  const [day, setDay] = useState<Date>()
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 5, 8),
    to: new Date(2026, 5, 19),
  })
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
      <Field>
        <FieldLabel htmlFor="date-picker-day">Delivery date</FieldLabel>
        <DatePicker
          id="date-picker-day"
          value={day}
          onValueChange={setDay}
          min={new Date(2026, 5, 3)}
          max={new Date(2026, 6, 20)}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="date-picker-range">Period</FieldLabel>
        <DateRangePicker id="date-picker-range" value={range} onValueChange={setRange} placeholder="Pick a period" />
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="date-picker-disabled">Not available</FieldLabel>
        <DatePicker id="date-picker-disabled" value={undefined} onValueChange={setDay} disabled />
      </Field>
    </div>
  )
}
