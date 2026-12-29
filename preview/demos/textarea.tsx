import { Textarea } from "@/components/ui/textarea"

export default function TextareaDemo() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      <Textarea aria-label="Message" placeholder="Write a message" />
      <Textarea aria-label="Message, wrong" defaultValue="Hi" aria-invalid />
      <Textarea aria-label="Message, disabled" placeholder="Disabled" disabled />
    </div>
  )
}
