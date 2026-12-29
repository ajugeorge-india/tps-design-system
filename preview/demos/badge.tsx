import { CheckIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const variants = ["default", "secondary", "destructive", "outline", "ghost"] as const

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {variants.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
      <Badge variant="link" render={<a href="#badge" />}>
        link
      </Badge>
      <Badge variant="secondary">
        <CheckIcon data-icon="inline-start" />
        Paid
      </Badge>
    </div>
  )
}
