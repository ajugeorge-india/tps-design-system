import { ChevronDownIcon, MinusIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"

export default function ButtonGroupDemo() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <ButtonGroup orientation="horizontal" aria-label="Period">
        <Button variant="outline">Day</Button>
        <Button variant="outline">Week</Button>
        <Button variant="outline">Month</Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Zoom">
        <Button variant="outline" size="icon" aria-label="Zoom in">
          <PlusIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Zoom out">
          <MinusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Save">
        <Button variant="secondary">Save</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary" size="icon" aria-label="More ways to save">
          <ChevronDownIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Address">
        <ButtonGroupText>https://</ButtonGroupText>
        <Input aria-label="Web address" placeholder="example.com" />
      </ButtonGroup>
    </div>
  )
}
