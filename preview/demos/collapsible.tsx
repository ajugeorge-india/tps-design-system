import { ChevronsUpDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export default function CollapsibleDemo() {
  return (
    <Collapsible className="flex w-full max-w-sm flex-col gap-2">
      <CollapsibleTrigger render={<Button variant="outline" className="justify-between" />}>
        3 more people
        <ChevronsUpDownIcon data-icon="inline-end" />
      </CollapsibleTrigger>
      <CollapsibleContent className="flex flex-col gap-1 rounded-lg border p-3 text-sm">
        <p>Ana Kovač</p>
        <p>John Doe</p>
        <p>Sun Li</p>
      </CollapsibleContent>
    </Collapsible>
  )
}
