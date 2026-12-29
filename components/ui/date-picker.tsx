"use client"

import * as React from "react"
import { format, isSameDay } from "date-fns"
import { CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type SharedProps = Omit<
  React.ComponentProps<typeof Button>,
  "value" | "onChange" | "children" | "variant" | "size"
> & {
  placeholder?: string
  /** The first day that can be picked. */
  min?: Date
  /** The last day that can be picked. */
  max?: Date
}

type DatePickerProps = SharedProps & {
  value: Date | undefined
  onValueChange: (value: Date | undefined) => void
}

type DateRangePickerProps = SharedProps & {
  value: DateRange | undefined
  onValueChange: (value: DateRange | undefined) => void
}

const showDate = (date: Date) => format(date, "PP")

function outside(min?: Date, max?: Date) {
  return [...(min ? [{ before: min }] : []), ...(max ? [{ after: max }] : [])]
}

/** The calendar's panel. Opening it moves focus to a day, not to the arrows above. */
function DatePanel({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)
  return (
    <PopoverContent
      ref={ref}
      align="start"
      className="w-auto p-0"
      initialFocus={() =>
        ref.current?.querySelector<HTMLElement>(
          '[role="gridcell"] button[tabindex="0"]'
        ) ?? true
      }
    >
      {children}
    </PopoverContent>
  )
}

/** The button. Its text is also its description, because a label replaces a button's text. */
function DateTrigger({
  text,
  placeholder,
  className,
  "aria-describedby": describedBy,
  ...props
}: React.ComponentProps<typeof Button> & {
  text?: string
  placeholder: string
}) {
  const textId = React.useId()
  return (
    <PopoverTrigger
      render={
        <Button
          variant="outline"
          data-slot="date-picker"
          data-empty={!text || undefined}
          aria-describedby={cn(textId, describedBy)}
          className={cn(
            "w-full justify-start font-normal data-empty:text-muted-foreground",
            className
          )}
          {...props}
        />
      }
    >
      <CalendarIcon data-icon="inline-start" aria-hidden="true" />
      <span id={textId} className="truncate">
        {text ?? placeholder}
      </span>
    </PopoverTrigger>
  )
}

function DatePicker({
  value,
  onValueChange,
  placeholder = "Pick a date",
  min,
  max,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <DateTrigger
        text={value && showDate(value)}
        placeholder={placeholder}
        {...props}
      />
      <DatePanel>
        <Calendar
          mode="single"
          selected={value}
          defaultMonth={value ?? min}
          startMonth={min}
          endMonth={max}
          disabled={outside(min, max)}
          onSelect={(date) => {
            onValueChange(date)
            setOpen(false)
          }}
        />
      </DatePanel>
    </Popover>
  )
}

function DateRangePicker({
  value,
  onValueChange,
  placeholder = "Pick a date",
  min,
  max,
  ...props
}: DateRangePickerProps) {
  const text =
    value?.from &&
    [...new Set([value.from, value.to ?? value.from].map(showDate))].join(" – ")
  return (
    <Popover>
      <DateTrigger text={text} placeholder={placeholder} {...props} />
      <DatePanel>
        <Calendar
          mode="range"
          numberOfMonths={2}
          selected={value}
          defaultMonth={value?.from ?? min}
          startMonth={min}
          endMonth={max}
          disabled={outside(min, max)}
          // With both ends chosen, the next day starts a new range. The calendar itself would
          // move only the end.
          onSelect={(range, day) =>
            onValueChange(
              value?.from && value.to && !isSameDay(value.from, value.to)
                ? { from: day, to: day }
                : range
            )
          }
        />
      </DatePanel>
    </Popover>
  )
}

export { DatePicker, DateRangePicker, type DateRange }
