import { CheckIcon } from "lucide-react"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"

const variants = ["default", "separator", "border"] as const

export default function MarkerDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {variants.map((variant) => (
        <Marker key={variant} variant={variant}>
          <MarkerIcon>
            <CheckIcon />
          </MarkerIcon>
          <MarkerContent>Sent today, {variant}</MarkerContent>
        </Marker>
      ))}
    </div>
  )
}
