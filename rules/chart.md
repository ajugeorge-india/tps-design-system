---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: dbb0241e63cb631a
sourceHash: fd6101987da7dbe5
---

# chart

## Status

Approved by the product owner on 2026-12-29.

## Summary

Draws numbers as a chart in the design system's colors. It wraps Recharts, so the parts of the chart
come from the package `recharts`.

## Usage

### When to use

- A trend over time, as lines or areas.
- A comparison of a few groups, as bars.

### When not to use

- For one or two numbers. Write them in a `card`.
- When people need exact values. Use `table`, or show both.
- For more than five series. Split them into several charts.

## States

| State | What people see | How to set it |
|---|---|---|
| Loading | A quiet surface of the same size | Not built in. Use `skeleton` |
| Empty | A sentence that says there is no data yet | Not built in. Use `empty` |
| Pointing at a value | A box with the label and values | `ChartTooltip` with `ChartTooltipContent` |

## Import

```tsx
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
} from "@/components/ui/chart"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `ChartTooltipContent` | `indicator` | `line`, `dot` (default), `dashed` |

## Tokens used

`--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`, `--radius-lg`, `--font-mono`, `--text-xs`, `--shadow-xl`, `--border-width`.

## Rules

- **CH1** **Must:** Name each series in `config` with a `label` and a `color`, and use `var(--color-<name>)` in the chart.
- **CH2** **Must:** Use only `var(--chart-1)` to `var(--chart-5)` as colors, in this order.
- **CH3** **Must:** Give `ChartContainer` `role="img"` and an `aria-label` that says what the chart shows.
- **CH4** **Must:** Set a height on `ChartContainer` with `className="aspect-auto h-64 w-full"`, or keep its shape of 16 to 9.
- **CH5** **Must:** With more than one series, add `ChartLegend` with `ChartLegendContent`.
- **CH6** **Advice:** Leave out grid lines and axes that do not help. Keep the horizontal lines.

## Accessibility

- A screen reader gets only the `aria-label`. Offer the same numbers as text or in a `table`.
- Do not rely on color alone. Label the series, or place the legend in the same order as the lines.

## Correct example

```tsx
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { month: "April", orders: 173 },
  { month: "May", orders: 209 },
  { month: "June", orders: 244 },
]
const config = { orders: { label: "Orders", color: "var(--chart-1)" } }

export default function Example() {
  return (
    <ChartContainer
      config={config}
      role="img"
      aria-label="Orders rose from 173 in April to 244 in June"
      className="aspect-auto h-64 w-full"
    >
      <BarChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="orders" fill="var(--color-orders)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
```

## Incorrect example

Raw colors, and nothing for people who cannot see the chart:

```tsx
<ChartContainer config={{}}>
  <BarChart data={data}>
    <Bar dataKey="orders" fill="#2563eb" />
  </BarChart>
</ChartContainer>
```

Put the label and a `--chart-*` color in `config`, and describe the chart in `aria-label`.
