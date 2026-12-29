import { Slider } from "@/components/ui/slider"

const examples = [
  { id: "volume", label: "Volume", value: [40] },
  { id: "price", label: "Price range", value: [20, 70] },
  { id: "off", label: "Disabled", value: [60], disabled: true },
]

export default function SliderDemo() {
  return (
    <div className="flex w-full flex-wrap gap-8">
      <div className="flex w-full max-w-xs flex-col gap-6">
        {examples.map(({ id, label, value, disabled }) => (
          <div key={id} className="flex flex-col gap-3 text-sm">
            <p id={`slider-${id}`}>{label}</p>
            <Slider orientation="horizontal" defaultValue={value} disabled={disabled} aria-labelledby={`slider-${id}`} />
          </div>
        ))}
      </div>
      <div className="flex h-48 flex-col items-center gap-3 text-sm">
        <p id="slider-vertical">Height</p>
        <Slider orientation="vertical" defaultValue={[50]} aria-labelledby="slider-vertical" />
      </div>
    </div>
  )
}
