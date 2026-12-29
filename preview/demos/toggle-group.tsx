import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const variants = ["default", "outline"] as const
const sizes = ["sm", "default", "lg"] as const
const orientations = ["horizontal", "vertical"] as const

function Items() {
  return (
    <>
      <ToggleGroupItem value="left" aria-label="Left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Right">
        <AlignRightIcon />
      </ToggleGroupItem>
    </>
  )
}

export default function ToggleGroupDemo() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      {variants.map((variant) =>
        sizes.map((size) => (
          <ToggleGroup key={`${variant}-${size}`} variant={variant} size={size} defaultValue={["left"]} aria-label={`Align, ${variant}, ${size}`}>
            <Items />
          </ToggleGroup>
        ))
      )}
      {orientations.map((orientation) => (
        <ToggleGroup key={orientation} variant="outline" spacing={0} orientation={orientation} multiple aria-label={`Align, joined, ${orientation}`}>
          <Items />
        </ToggleGroup>
      ))}
    </div>
  )
}
