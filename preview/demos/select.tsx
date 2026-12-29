import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select"

const items = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Administrator" },
]

export default function SelectDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {(["default", "sm"] as const).map((size) => (
        <Select key={size} items={items} defaultValue={size === "sm" ? "admin" : null}>
          <SelectTrigger size={size} aria-label={`Role, ${size}`} className="w-48">
            <SelectValue placeholder="Choose a role" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Can view</SelectLabel>
              <SelectItem value="viewer">Viewer</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Can change</SelectLabel>
              <SelectItem value="editor">Editor</SelectItem>
              <SelectItem value="admin">Administrator</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      ))}
    </div>
  )
}
