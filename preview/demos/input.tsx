import { Input } from "@/components/ui/input"

export default function InputDemo() {
  return (
    <div className="flex max-w-md flex-col gap-2">
      <Input aria-label="Normal" placeholder="Such as Sam Lee" />
      <Input aria-label="Disabled" disabled defaultValue="Disabled" />
      <Input aria-label="Invalid" aria-invalid defaultValue="Invalid" />
      <Input aria-label="File" type="file" />
    </div>
  )
}
