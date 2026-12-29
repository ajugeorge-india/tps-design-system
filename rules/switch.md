---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# switch

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Turns one setting on or off, at once. Like a light switch, it needs no other step: no Save button and
no form to send. That is what makes it different from a checkbox, which records a choice that is
sent later with the rest of a form.

Because the change is live, people need to see that it worked. Show "Saved" beside the switch, and
move the switch back if saving fails. For a change with serious results, ask first.

Use `default` size. Use `sm` in long lists of settings.

## Usage

### When to use

- A setting that takes effect at once, such as dark mode or email alerts.
- Turning a feature or a connection to another service on or off.
- Any choice with two states, on and off, where the name of the setting makes both clear.

### When not to use

- In a form that is sent with a button. Use `checkbox`, if it is in the index.
- For a change that people should review before it applies. Use `checkbox` and a Save button.
- For two choices with their own names, such as list view and grid view. Use `select`.
- For more than two choices. Use `select`, or `radio-group` if it is in the index.
- To start an action. Use `button`.
- Without a label. The switch alone does not say what it changes.

## States

| State | What people see | How to set it |
|---|---|---|
| Off | A gray track with the knob on the left | Nothing to do |
| On | A track in the `--primary` color with the knob on the right | `defaultChecked`, or `checked` with `onCheckedChange` |
| Focused | A ring in the `--ring` color | Built in |
| Disabled, off | The gray track, half transparent, with a "not allowed" cursor | `disabled` |
| Disabled, on | The `--primary` track, half transparent, so people can see that it is locked on | `disabled` with `checked` or `defaultChecked` |
| Saving | The switch has moved, "Saving" is beside it, and more clicks do nothing | Not built in. `readOnly`, as in the example |
| Not saved | The switch is back where it was, with a red edge and an error | Not built in. `aria-invalid` and `FieldError`, as in the example |

## Import

```tsx
import { Switch } from "@/components/ui/switch"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Switch` | `size` | `sm`, `default` (default) |

## Tokens used

`--background`, `--foreground`, `--primary`, `--primary-foreground`, `--destructive`, `--input`, `--ring`, `--border-width`.

## Rules

- **W1** **Proposed must:** Put it in a `Field` with `orientation="horizontal"`, with a `FieldLabel` whose `htmlFor` matches its `id`.
- **W2** **Proposed must:** Name the setting in the label, such as "Email alerts". Do not write "Enable", and do not change the label when the switch changes.
- **W3** **Proposed must:** Apply and save the change at once. Never make a switch wait for a Save button or a form. If a form on the same page has a Save button, keep the switch outside that form.
- **W4** **Proposed must:** Show that the change was saved, such as "Saved" beside the switch. If saving fails, move the switch back and show an error.
- **W5** **Proposed must:** For a change with serious results, such as making a profile or files public, ask with a `dialog` before the switch moves.
- **W6** **Proposed must:** When a switch is disabled, say why in its description.
- **W7** **Advice:** Say in the description what happens when it is on.
- **W8** **Advice:** Use the default size. Keep `sm` for long lists.

## Accessibility

- Space and Enter change it. It is announced as a switch that is on or off.
- Outside a field, give it an `aria-label`.
- Put "Saving" and "Saved" in an element with `role="status"`, so that they are read out.
- While saving, use `readOnly` and not `disabled`, so that keyboard focus stays on the switch.

## Correct example

```tsx
import { useState } from "react"
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

// Replace this with the request that saves the setting.
async function saveSetting(on: boolean) {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return on
}

// Saves at once, says so, and moves back if saving fails.
export default function Example() {
  const [on, setOn] = useState(true)
  const [status, setStatus] = useState("")
  const [error, setError] = useState("")

  async function change(next: boolean) {
    setOn(next)
    setError("")
    setStatus("Saving")
    try {
      await saveSetting(next)
      setStatus("Saved")
    } catch {
      setOn(!next)
      setStatus("")
      setError("This change could not be saved. Try again.")
    }
  }

  return (
    <Field orientation="horizontal" className="max-w-md" data-invalid={error ? true : undefined}>
      <FieldContent>
        <FieldLabel htmlFor="alerts">Email alerts</FieldLabel>
        <FieldDescription id="alerts-help">Sends an email when someone mentions you.</FieldDescription>
        {error && <FieldError id="alerts-error">{error}</FieldError>}
      </FieldContent>
      <span role="status" className="text-sm text-muted-foreground">
        {status}
      </span>
      <Switch
        id="alerts"
        checked={on}
        onCheckedChange={change}
        readOnly={status === "Saving"}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "alerts-help alerts-error" : "alerts-help"}
      />
    </Field>
  )
}
```

## Incorrect example

A switch that waits for a Save button, with a label that changes:

```tsx
<form>
  <span>{on ? "Disable alerts" : "Enable alerts"}</span>
  <Switch checked={on} onCheckedChange={setOn} />
  <Button type="submit">Save changes</Button>
</form>
```

Save the change in `onCheckedChange`, remove the button, and use a `Field` with the fixed label
"Email alerts".
