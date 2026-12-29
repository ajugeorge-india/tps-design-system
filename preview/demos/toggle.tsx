import { BoldIcon } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

const variants = ["default", "outline"] as const
const sizes = ["sm", "default", "lg"] as const

export default function ToggleDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {variants.map((variant) =>
        sizes.map((size) => (
          <Toggle key={`${variant}-${size}`} variant={variant} size={size} aria-label={`Bold, ${variant}, ${size}`}>
            <BoldIcon />
          </Toggle>
        ))
      )}
      <Toggle defaultPressed>
        <BoldIcon />
        Pressed
      </Toggle>
      <Toggle disabled>Disabled</Toggle>
    </div>
  )
}
