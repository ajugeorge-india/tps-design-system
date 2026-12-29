import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="flex max-w-md flex-col gap-4 text-sm">
      <p>Above</p>
      <Separator orientation="horizontal" />
      <div className="flex h-5 items-center gap-4">
        <span>Left</span>
        <Separator orientation="vertical" />
        <span>Right</span>
      </div>
    </div>
  )
}
