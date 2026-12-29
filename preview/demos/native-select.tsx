import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select"

const sizes = ["default", "sm"] as const

export default function NativeSelectDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {sizes.map((size) => (
        <NativeSelect key={size} size={size} aria-label={`Country, ${size}`} defaultValue="hr">
          <NativeSelectOptGroup label="Europe">
            <NativeSelectOption value="hr">Croatia</NativeSelectOption>
            <NativeSelectOption value="pt">Portugal</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Asia">
            <NativeSelectOption value="in">India</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      ))}
      <NativeSelect aria-label="Country, wrong" aria-invalid>
        <NativeSelectOption>Choose a country</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-label="Country, disabled" disabled>
        <NativeSelectOption>Disabled</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}
