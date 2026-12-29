import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

const rows = Array.from({ length: 20 }, (_, index) => `Version ${20 - index}`)

export default function ScrollAreaDemo() {
  return (
    <div className="flex w-full flex-wrap gap-4">
      <ScrollArea className="h-40 w-48 rounded-lg border">
        <ul className="flex flex-col gap-2 p-4 text-sm">
          {rows.map((row) => (
            <li key={row}>{row}</li>
          ))}
        </ul>
        <ScrollBar orientation="vertical" />
      </ScrollArea>
      <ScrollArea className="w-72 self-start rounded-lg border">
        <ul className="flex w-max gap-4 p-4 text-sm">
          {rows.map((row) => (
            <li key={row}>{row}</li>
          ))}
        </ul>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}
