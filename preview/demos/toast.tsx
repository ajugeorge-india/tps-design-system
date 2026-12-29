import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

const types = ["success", "info", "warning", "error", "loading"] as const

export default function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast.add({ title: "Link copied" })}>
        plain
      </Button>
      {types.map((type) => (
        <Button
          key={type}
          variant="outline"
          onClick={() => toast.add({ type, title: `This is a ${type} message`, description: "It closes by itself." })}
        >
          {type}
        </Button>
      ))}
      <Button
        variant="outline"
        onClick={() =>
          toast.add({ title: "Message deleted", actionProps: { children: "Undo", onClick: () => toast.close() } })
        }
      >
        with an action
      </Button>
      <Toaster />
    </div>
  )
}
