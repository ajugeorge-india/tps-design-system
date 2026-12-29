---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# textarea

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Takes text with several lines. It grows with the text, so people can see what they wrote.

## Usage

### When to use

- A message, a description, or a comment.

### When not to use

- For one line, such as a name. Use `input`.
- For a message box with buttons inside. Use `InputGroupTextarea` from `input-group`.

## States

| State | What people see | How to set it |
|---|---|---|
| Empty | The placeholder, if there is one | `placeholder` |
| Focused | A ring around the box | Built in |
| Disabled | Half transparent on a quiet surface | `disabled`, with `data-disabled` on `Field` |
| Invalid | A red edge and ring | `aria-invalid`, with `data-invalid` on `Field` |

## Import

```tsx
import { Textarea } from "@/components/ui/textarea"
```

## Variants and sizes

None.

## Tokens used

`--muted-foreground`, `--destructive`, `--input`, `--ring`, `--radius-lg`, `--text-sm`, `--text-base`, `--border-width`.

## Rules

- **TX1** **Proposed must:** Put it in a `Field`, with the `id` on `Textarea` and `htmlFor` on `FieldLabel`.
- **TX2** **Proposed must:** Do not use the placeholder as the label. It disappears when someone types.
- **TX3** **Proposed must:** If the text has a limit, set `maxLength` and show how many characters are left in `FieldDescription`.
- **TX4** **Advice:** Set a height with a class such as `min-h-24`, to show how much text you expect.

## Accessibility

- Enter starts a new line. If a shortcut sends the text, write it below the box.

## Correct example

```tsx
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

export default function Example() {
  return (
    <Field className="max-w-md">
      <FieldLabel htmlFor="note">Note for the courier</FieldLabel>
      <Textarea id="note" name="note" maxLength={200} aria-describedby="note-help" className="min-h-24" />
      <FieldDescription id="note-help">Up to 200 characters.</FieldDescription>
    </Field>
  )
}
```

## Incorrect example

A placeholder in place of a label:

```tsx
<Textarea placeholder="Note for the courier" />
```

Add a `FieldLabel`, and use the placeholder only for an example.
