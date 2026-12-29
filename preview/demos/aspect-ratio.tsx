import { AspectRatio } from "@/components/ui/aspect-ratio"

const ratios = [
  { label: "16 to 9", ratio: 16 / 9 },
  { label: "1 to 1", ratio: 1 },
  { label: "3 to 4", ratio: 3 / 4 },
]

export default function AspectRatioDemo() {
  return (
    <div className="grid max-w-lg grid-cols-3 items-start gap-4">
      {ratios.map(({ label, ratio }) => (
        <AspectRatio
          key={label}
          ratio={ratio}
          className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground"
        >
          {label}
        </AspectRatio>
      ))}
    </div>
  )
}
