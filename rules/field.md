---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# field

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Joins a form control with its label, help text, and error. It sets the space between them and tells
screen readers that they belong together. Almost every form is a stack of fields.

Use `vertical`, the default, for text inputs and selects. Use `horizontal` for a switch, with the
label on the left. `FieldGroup` stacks fields, and `FieldSet` with `FieldLegend` names a group of
related ones.

## Usage

### When to use

- Every control in a form.
- A single setting with a label and a description.
- A group of related fields, such as an address.

### When not to use

- To show information that cannot be changed. Use plain text.
- For a lone control with no room for a visible label, such as a search box in a toolbar. Use the control with an `aria-label`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A label above the control, or beside it when `horizontal` | Nothing to do |
| With help | Quiet text below the control or label | `FieldDescription` |
| Invalid | The label, the typed text, and the edge of the control turn red, with a message below | `data-invalid` on `Field`, `aria-invalid` on the control, and `FieldError` |
| Disabled | The label and the control are half transparent | `data-disabled` on `Field` and `disabled` on the control |
| Optional | "(optional)" after the label | Write it in `FieldLabel` |
| Sending | The fields keep their values, and the button of the form shows its loading state | Not built in. See `button` |

## Import

```tsx
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
} from "@/components/ui/field"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `FieldLegend` | `variant` | `legend` (default), `label` |
| `Field` | `orientation` | `vertical` (default), `horizontal`, `responsive` |

## Tokens used

`--background`, `--primary`, `--muted`, `--muted-foreground`, `--destructive`, `--ring`, `--brand-11`, `--radius-lg`, `--text-sm`, `--text-base`, `--border-width`.

## Rules

- **F1** **Proposed must:** Put every form control in a `Field` with a `FieldLabel`. Set `htmlFor` on the label to the `id` of the control.
- **F2** **Proposed must:** To show an error, set `data-invalid` on `Field` and `aria-invalid` on the control, and add `FieldError` with an `id`. Set `aria-describedby` on the control to that `id`.
- **F3** **Proposed must:** Put help text in `FieldDescription` with an `id`, and point `aria-describedby` on the control to it, also on a `RadioGroup`.
- **F4** **Proposed must:** Stack fields in a `FieldGroup`. Do not add margins or gaps between fields in a `FieldGroup` yourself. For fields side by side, use another `FieldGroup` with `className="grid sm:grid-cols-2"`, which keeps the same gap.
- **F5** **Proposed must:** Group related fields with `FieldSet`, and name the group with `FieldLegend`. If a card title already names it, leave out `FieldLegend`, give the heading in `CardTitle` an `id`, and set `aria-labelledby` on `FieldSet` to that `id`.
- **F10** **Proposed must:** When a radio button or checkbox has help text, put its `FieldLabel` and `FieldDescription` in `FieldContent`, after the control. Otherwise the control sits beside the middle of the text.
- **F11** **Proposed must:** Put a link, such as to the terms, in `FieldDescription`, not in the label. A label with a link inside gets holes in its text.
- **F6** **Proposed must:** For a `switch`, use `orientation="horizontal"`, with the label and description inside `FieldContent`, before the switch.
- **F7** **Advice:** Say in the error how to fix it. Write "Enter a full email address", not "Invalid email".
- **F8** **Proposed must:** Show an error after the person sends the form, not while they type or when they leave the field.
- **F9** **Advice:** Ask only for what is needed. Mark fields that can be left empty with "(optional)" in the label, not the others with a star.

## Accessibility

- `FieldError` is read out when it appears.
- When a form is sent with errors, move focus to the first field with an error.

## Correct example

```tsx
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export default function Example() {
  return (
    <FieldGroup className="max-w-md">
      <Field data-invalid>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" type="email" autoComplete="email" defaultValue="sam@" aria-invalid aria-describedby="email-error" />
        <FieldError id="email-error">Enter a full email address, such as sam@example.com.</FieldError>
      </Field>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="news">Product news</FieldLabel>
          <FieldDescription id="news-help">About one email a month.</FieldDescription>
        </FieldContent>
        <Switch id="news" aria-describedby="news-help" />
      </Field>
    </FieldGroup>
  )
}
```

## Incorrect example

A label that is not joined to its control, and an error shown only in color:

```tsx
<div className="mb-4">
  <p>Email</p>
  <Input className="border-destructive" />
  <p className="text-destructive">Invalid</p>
</div>
```

Use `Field`, `FieldLabel` with `htmlFor`, `aria-invalid`, and a `FieldError` that says what to do.
