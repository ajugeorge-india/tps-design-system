import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"

export default function CheckboxDemo() {
  return (
    <FieldGroup className="max-w-xs gap-3">
      <Field orientation="horizontal">
        <Checkbox id="checkbox-off" />
        <FieldLabel htmlFor="checkbox-off">Send me news</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-on" defaultChecked />
        <FieldLabel htmlFor="checkbox-on">Remember me</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="checkbox-disabled" defaultChecked disabled />
        <FieldLabel htmlFor="checkbox-disabled">Required by your team</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-invalid>
        <Checkbox id="checkbox-invalid" aria-invalid aria-describedby="checkbox-error" />
        <FieldLabel htmlFor="checkbox-invalid">I accept the terms</FieldLabel>
      </Field>
      <FieldError id="checkbox-error">Accept the terms to go on.</FieldError>
    </FieldGroup>
  )
}
