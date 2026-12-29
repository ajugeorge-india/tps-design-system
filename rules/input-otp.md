---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# input-otp

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Takes a one-time code, with one box for each character. People can type or paste it, and phones
offer the code from a message.

## Usage

### When to use

- A code from a message or an authenticator app.

### When not to use

- For a password or a long number. Use `input`.
- For a code with an unknown length. Use `input`.

## States

| State | What people see | How to set it |
|---|---|---|
| Empty | Boxes with a blinking line in the active one | The starting state |
| Partly filled | The typed characters | `value` and `onChange` |
| Complete | All boxes are filled | `onComplete` is called |
| Invalid | A red edge and ring | `aria-invalid` on each `InputOTPSlot` |
| Disabled | Half transparent | `disabled` |

## Import

```tsx
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--destructive`, `--input`, `--ring`, `--radius-lg`, `--text-sm`, `--border-width`.

## Rules

- **IO1** **Proposed must:** Set `maxLength` to the length of the code, and add one `InputOTPSlot` for each position with an `index` from 0.
- **IO2** **Proposed must:** For a code of digits, pass `pattern={REGEXP_ONLY_DIGITS}` from the package `input-otp`.
- **IO3** **Proposed must:** `onChange` gives the text itself, not an event.
- **IO4** **Proposed must:** When the code is wrong, say so in `FieldError`, keep what was typed, and offer a new code.
- **IO5** **Advice:** Check the code in `onComplete`, so that nobody has to press a button. Keep a button for people who correct a digit.
- **IO6** **Advice:** Split six digits into two groups of three with `InputOTPSeparator`.

## Accessibility

- It is one single input for screen readers, so one label is enough.

## Correct example

```tsx
import { REGEXP_ONLY_DIGITS } from "input-otp"
import { Field, FieldLabel } from "@/components/ui/field"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

export default function Example() {
  return (
    <Field>
      <FieldLabel htmlFor="code">Code from your message</FieldLabel>
      <InputOTP id="code" maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </Field>
  )
}
```

## Incorrect example

Fewer boxes than characters, and an event that is not one:

```tsx
<InputOTP maxLength={6} onChange={(event) => setCode(event.target.value)}>
  <InputOTPSlot index={1} />
</InputOTP>
```

Add six slots from `index={0}` in an `InputOTPGroup`, and use the text that `onChange` gives.
