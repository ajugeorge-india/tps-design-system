import { cn } from "cn"
import { LoaderCircleIcon, PlusIcon, TrashIcon } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"

const variants = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const
const sizes = ["xs", "sm", "default", "lg"] as const
const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const

export default function ButtonDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {variants.map((v) => (
          <Button key={v} variant={v}>
            {v}
          </Button>
        ))}
        <Button disabled>disabled</Button>
        <Button disabled focusableWhenDisabled>
          <LoaderCircleIcon data-icon="inline-start" className="animate-spin" aria-hidden="true" />
          loading
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {sizes.map((s) => (
          <Button key={s} size={s}>
            {s}
          </Button>
        ))}
        {iconSizes.map((s) => (
          <Button key={s} size={s} variant="outline" aria-label={`Delete, ${s}`}>
            <TrashIcon />
          </Button>
        ))}
        <Button>
          <PlusIcon data-icon="inline-start" />
          With icon
        </Button>
        <a href="#top" className={cn(buttonVariants({ variant: "outline" }))}>
          Link that looks like a button
        </a>
      </div>
    </div>
  )
}
