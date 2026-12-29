import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const data = [
  { month: "January", web: 186, app: 80 },
  { month: "February", web: 305, app: 200 },
  { month: "March", web: 237, app: 120 },
  { month: "April", web: 173, app: 190 },
  { month: "May", web: 209, app: 130 },
]
const config = {
  web: { label: "Web", color: "var(--chart-1)" },
  app: { label: "App", color: "var(--chart-2)" },
} satisfies ChartConfig
const months = <XAxis dataKey="month" tickLine={false} axisLine={false} tickFormatter={(m: string) => m.slice(0, 3)} />

export default function ChartDemo() {
  return (
    <div className="grid w-full gap-6 md:grid-cols-3">
      <ChartContainer config={config} role="img" aria-label="Visits by month, as bars">
        <BarChart data={data}>
          <CartesianGrid vertical={false} />
          {months}
          <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="web" fill="var(--color-web)" radius={4} />
          <Bar dataKey="app" fill="var(--color-app)" radius={4} />
        </BarChart>
      </ChartContainer>
      <ChartContainer config={config} role="img" aria-label="Visits by month, as lines">
        <LineChart data={data} margin={{ left: 12, right: 12 }}>
          <CartesianGrid vertical={false} />
          {months}
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <Line dataKey="web" stroke="var(--color-web)" strokeWidth={2} dot={false} />
          <Line dataKey="app" stroke="var(--color-app)" strokeWidth={2} dot={false} />
        </LineChart>
      </ChartContainer>
      <ChartContainer config={config} role="img" aria-label="Visits by month, as areas">
        <AreaChart data={data} margin={{ left: 12, right: 12 }}>
          <CartesianGrid vertical={false} />
          {months}
          <ChartTooltip content={<ChartTooltipContent indicator="dashed" />} />
          <Area dataKey="web" stackId="all" fill="var(--color-web)" fillOpacity={0.4} stroke="var(--color-web)" />
          <Area dataKey="app" stackId="all" fill="var(--color-app)" fillOpacity={0.4} stroke="var(--color-app)" />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}
