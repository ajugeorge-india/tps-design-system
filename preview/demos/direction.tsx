import { DirectionProvider } from "@/components/ui/direction"
import { Slider } from "@/components/ui/slider"

const directions = ["ltr", "rtl"] as const

export default function DirectionDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      {directions.map((direction) => (
        <DirectionProvider key={direction} direction={direction}>
          <div dir={direction} className="flex flex-col gap-2 text-sm">
            <p id={`direction-${direction}`}>{direction === "ltr" ? "Left to right" : "من اليمين إلى اليسار"}</p>
            <Slider defaultValue={[25]} aria-labelledby={`direction-${direction}`} />
          </div>
        </DirectionProvider>
      ))}
    </div>
  )
}
