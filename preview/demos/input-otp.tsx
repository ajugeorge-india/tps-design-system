import { useState } from "react"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

const states = [
  { label: "Code", value: "123" },
  { label: "Code, wrong", value: "123456", invalid: true },
  { label: "Code, disabled", value: "", disabled: true },
]

function Code({ label, value: start, invalid, disabled }: (typeof states)[number]) {
  const [value, setValue] = useState(start)
  return (
    <InputOTP maxLength={6} value={value} onChange={setValue} disabled={disabled} aria-label={label} aria-invalid={invalid}>
      <InputOTPGroup>
        {[0, 1, 2].map((index) => (
          <InputOTPSlot key={index} index={index} aria-invalid={invalid} />
        ))}
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        {[3, 4, 5].map((index) => (
          <InputOTPSlot key={index} index={index} aria-invalid={invalid} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )
}

export default function InputOTPDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      {states.map((state) => (
        <Code key={state.label} {...state} />
      ))}
    </div>
  )
}
