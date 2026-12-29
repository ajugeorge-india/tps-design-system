import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LabelDemo() {
  return (
    <div className="flex max-w-md flex-col gap-2">
      <Label htmlFor="demo-search">Search projects</Label>
      <Input id="demo-search" type="search" />
    </div>
  )
}
