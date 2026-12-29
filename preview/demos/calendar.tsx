import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"

const month = new Date(2026, 5, 1)

export default function CalendarDemo() {
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 5, 12))
  const [range, setRange] = useState<{ from: Date | undefined; to?: Date }>()
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Calendar
        mode="single"
        defaultMonth={month}
        selected={day}
        onSelect={setDay}
        className="rounded-lg border"
      />
      <Calendar
        mode="range"
        captionLayout="dropdown"
        startMonth={new Date(2024, 0)}
        endMonth={new Date(2028, 11)}
        defaultMonth={month}
        disabled={{ dayOfWeek: [0] }}
        selected={range}
        onSelect={setRange}
        className="rounded-lg border"
      />
    </div>
  )
}
