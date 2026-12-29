import { Field, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupDemo() {
  return (
    <FieldSet className="max-w-xs">
      <FieldLegend variant="label">Delivery</FieldLegend>
      <RadioGroup defaultValue="standard" aria-label="Delivery">
        <Field orientation="horizontal">
          <RadioGroupItem value="standard" id="radio-standard" />
          <FieldLabel htmlFor="radio-standard">Standard</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="express" id="radio-express" />
          <FieldLabel htmlFor="radio-express">Express</FieldLabel>
        </Field>
        <Field orientation="horizontal" data-disabled>
          <RadioGroupItem value="pickup" id="radio-pickup" disabled />
          <FieldLabel htmlFor="radio-pickup">Pick up, not available</FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  )
}
