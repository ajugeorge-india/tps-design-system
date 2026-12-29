import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export default function FieldDemo() {
  return (
    <FieldSet className="max-w-md">
      <FieldLegend variant="legend">Contact details</FieldLegend>
      <FieldDescription>Used only for account messages.</FieldDescription>
      <FieldGroup>
        <Field orientation="vertical">
          <FieldLabel htmlFor="demo-name">Name</FieldLabel>
          <Input id="demo-name" autoComplete="name" />
          <FieldDescription>As it should appear on invoices.</FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="demo-email">Email</FieldLabel>
          <Input id="demo-email" type="email" defaultValue="sam@" aria-invalid aria-describedby="demo-email-error" />
          <FieldError id="demo-email-error">Enter a full email address, such as sam@example.com.</FieldError>
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="demo-news">Product news</FieldLabel>
            <FieldDescription id="demo-news-help">About one email a month.</FieldDescription>
          </FieldContent>
          <Switch id="demo-news" aria-describedby="demo-news-help" />
        </Field>
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="demo-city">City</FieldLabel>
            <FieldDescription>Beside the label when there is room.</FieldDescription>
          </FieldContent>
          <Input id="demo-city" autoComplete="address-level2" />
        </Field>
        <FieldSet>
          <FieldLegend variant="label">Send invoices to</FieldLegend>
          <Field orientation="horizontal">
            <Checkbox id="demo-invoice-me" defaultChecked />
            <FieldLabel htmlFor="demo-invoice-me">Me</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="demo-invoice-team" />
            <FieldLabel htmlFor="demo-invoice-team">My team</FieldLabel>
          </Field>
        </FieldSet>
      </FieldGroup>
    </FieldSet>
  )
}
