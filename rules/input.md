---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# input

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Takes one line that people type: text, a number, an email or web address, a password, a date, or a
file. It is the most common part of a form.

It never stands without a name. In a form it sits in a `field`, which adds a label that stays
visible, help text for the format, and an error when something is wrong.

The `type` changes how it works, so pick the closest one:

| `type` | What it does |
|---|---|
| `email`, `url`, `tel` | Shows a phone keyboard that suits the answer |
| `password` | Hides the characters |
| `number` | Accepts only numbers. Use it for amounts, not for codes or phone numbers |
| `search` | For a search box |
| `date`, `file` | Opens the date or file picker of the browser |
| `text` | Everything else. For codes made of digits, add `inputMode="numeric"` |

## Usage

### When to use

- A short answer in a form, such as a name, email, or web address.
- A search box.
- Changing a name or title in place.
- A setting that is one line, such as a key or a web address.
- A number, date, or password, with the matching `type`.

### When not to use

- For more than one line. Use `textarea`, if it is in the index.
- When the answers are known. Use `select`, or `combobox` if it is in the index and the list is long.
- To turn something on or off. Use `switch`.
- For details that are not needed. Each extra field makes a form harder to finish.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | An empty box with an edge, and quiet example text if there is a placeholder | Nothing to do |
| Focused | The edge and a ring in the `--ring` color | Built in |
| Filled | The typed text in the normal text color | `value` or `defaultValue` |
| Error | A red edge and ring. In an invalid `Field`, the text turns red and a message appears below | `aria-invalid`, with `FieldError` |
| Disabled | Half transparent with a gray surface. It cannot be focused or copied from | `disabled` |
| Read-only | It looks the same as a normal input, but the text cannot be changed. It can be focused and copied | `readOnly` |
| Password shown | The typed characters, with a button at the right to hide them again | Not built in. See the second example |

## Import

```tsx
import { Input } from "@/components/ui/input"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--muted-foreground`, `--destructive`, `--input`, `--ring`, `--radius-lg`, `--text-sm`, `--text-base`, `--border-width`.

## Rules

- **I1** **Proposed must:** Put it in a `field`. Outside a field, give it an `aria-label` or a `label`.
- **I2** **Proposed must:** Set the closest `type`, as the Summary shows.
- **I3** **Proposed must:** For personal details, set `autoComplete`, such as `name`, `email`, or `new-password`.
- **I4** **Proposed must:** Do not use the placeholder as the label, or for anything people need while typing. It disappears.
- **I5** **Proposed must:** Do not change its height, border, or colors. Set its width on the element around it.
- **I6** **Proposed must:** Do not use `readOnly` alone to show a value that cannot be changed, because it looks like a normal input. Show plain text, or say in the help text why it cannot be changed.
- **I7** **Proposed must:** Check the answer when the person sends the form, not on every key and not when they leave the input. An error that appears on leaving moves the button while it is being pressed, and the press is lost. Once an error shows, let it go away while they type, but never let a new one appear then. Move the focus to the first input with an error after sending.
- **I8** **Proposed must:** Keep passwords hidden at first, with `type="password"`. Show them only when the person presses a button to do so.
- **I9** **Advice:** Give a new password a button that shows and hides it, as in the second example.
- **I10** **Advice:** Set `noValidate` on the form and show errors with `FieldError`. Otherwise the browser shows its own message in its own style.
- **I11** **Advice:** Make the width fit the expected answer. A postcode needs less room than an address.

## Accessibility

- Set `aria-invalid` when the value has an error. This also turns the border red.
- Point `aria-describedby` at the help text, and at the error when there is one, so that both are read
  out with the input.
- The label must stay visible while someone types.
- The button that shows a password needs an `aria-label` that changes, "Show password" or "Hide
  password".

## Correct example

```tsx
import { useState } from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

// Checks the answer when the person sends the form. The error goes away once it is fixed.
export default function Example() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const isFull = (text: string) => /\S@\S+\.\S/.test(text)
  return (
    <form
      noValidate
      className="flex max-w-sm flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (isFull(email)) return
        setError("Enter a full email address, such as sam@example.com.")
        document.getElementById("work-email")?.focus()
      }}
    >
      <Field data-invalid={error ? true : undefined}>
        <FieldLabel htmlFor="work-email">Work email</FieldLabel>
        <Input
          id="work-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            // Only sending shows an error. Typing can only take it away.
            if (isFull(event.target.value)) setError("")
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "work-email-help work-email-error" : "work-email-help"}
        />
        <FieldDescription id="work-email-help">We send the invoice here.</FieldDescription>
        {error && <FieldError id="work-email-error">{error}</FieldError>}
      </Field>
      <Button type="submit">Save email</Button>
    </form>
  )
}

// A password that people can show and hide.
export function PasswordExample() {
  const [shown, setShown] = useState(false)
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="new-password">New password</FieldLabel>
      <div className="relative">
        <Input id="new-password" type={shown ? "text" : "password"} autoComplete="new-password" className="pr-9" aria-describedby="new-password-help" />
        <Button
          variant="ghost"
          size="icon-sm"
          className="absolute inset-y-0 right-0.5 my-auto"
          aria-label={shown ? "Hide password" : "Show password"}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOffIcon /> : <EyeIcon />}
        </Button>
      </div>
      <FieldDescription id="new-password-help">At least 12 characters.</FieldDescription>
    </Field>
  )
}
```

## Incorrect example

The placeholder is the only label, and the look is changed:

```tsx
<Input placeholder="Email" className="h-12 rounded-full" />
```

Add a `FieldLabel`, set `type="email"`, and leave the height and corners alone.
