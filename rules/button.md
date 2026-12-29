---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: f9be0c7bf7a1536e
sourceHash: 84a52ab22bec9178
---

# button

## Status

Approved by the product owner on 2026-12-29.

## Summary

Starts an action on the current page. People click or tap it, or press Enter or Space, and
something happens: a form is sent, a dialog opens, or data changes. The label says what will
happen.

The variant shows how important the action is:

| Variant | Use it for |
|---|---|
| `default` | The main action of a section |
| `outline` | Other actions beside the main one, such as Cancel |
| `secondary` | A supporting action that needs more weight than `ghost`, where a border would be too much |
| `ghost` | Low-priority actions, and icon buttons in toolbars and rows |
| `destructive` | Actions that delete something or cannot be undone |
| `link` | A minor action that sits in or beside text |

The size fits the place: `default` almost everywhere, `sm` or `xs` in card headers and table
rows, and `lg` for one prominent action on a page.

## Usage

### When to use

- Sending a form.
- Opening a dialog.
- The main action of a page or section.
- Confirming or canceling.
- Any other action that changes something on the page.

### When not to use

- To go to another page. Use a link, styled with `buttonVariants` if it should look like a button.
- To turn a setting on or off. Use `switch`.
- To pick one option from a list. Use `select`.
- As a wrapper around other controls. A button must not contain a link, an input, or another
  button.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | The normal look of the variant | Nothing to do |
| Hover | A small change of background. `link` gets an underline | Built in |
| Pressed | The button moves down by 1 pixel | Built in |
| Focused | A ring in the `--ring` color, for keyboard use | Built in |
| Open | `outline`, `secondary`, and `ghost` keep a filled background while the menu or dialog they opened is showing | Built in |
| Disabled | Half transparent. It cannot be clicked or focused | `disabled` |
| Loading | Full color, with a spinning icon and a label such as "Saving changes". It ignores clicks and keeps focus | `disabled focusableWhenDisabled`, with `LoaderCircleIcon` |
| Invalid | A red border and ring | `aria-invalid`. Rarely needed on a button |

## Import

```tsx
import { Button, buttonVariants } from "@/components/ui/button"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Button` | `variant` | `default` (default), `outline`, `secondary`, `ghost`, `destructive`, `link` |
| `Button` | `size` | `default` (default), `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg` |

## Tokens used

`--background`, `--foreground`, `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--muted`, `--destructive`, `--border`, `--input`, `--ring`, `--brand-11`, `--radius-md`, `--radius-lg`, `--text-xs`, `--text-sm`, `--border-width`.

## Rules

- **B1** **Must:** Set `type="submit"` on the button that sends a form. Without it, the button does nothing in a form.
- **B2** **Must:** Use only one `default` button in each section of a page, and one in each dialog. Use `outline` or `ghost` for the others.
- **B3** **Must:** Use `destructive` only for actions that delete something or cannot be undone.
- **B4** **Must:** Start the label with a verb and say what will happen, such as "Save changes" or "Delete project". Never use "Click here", "Submit", "OK", or "Yes". Write "Return to address", not "Back to address".
- **B5** **Must:** Give a button that shows only an icon an `icon` size and an `aria-label` that names the action.
- **B6** **Must:** When a button is disabled, say near it why, and what to do to turn it on. If that is not possible, leave it on and show an error when it is pressed.
- **B7** **Must:** While an action is running, show the loading state, so that people know it started and cannot start it twice. Until it ends, also turn off other buttons that would change the same thing.
- **B8** **Must:** For a link that looks like a button, use `<a className={cn(buttonVariants({ variant: "outline" }))}>`. Do not render `Button` as a link. Import `cn` from `"cn"`. Without it, the border is lost.
- **B9** **Must:** Beside text, add `data-icon="inline-start"` or `data-icon="inline-end"` to the icon. Do not set the size of the icon.
- **B10** **Advice:** Use sentence case, and keep the label to about three words.

## Accessibility

- Enter and Space press the button. The focus ring is built in, so do not remove it.
- Text that explains a disabled button must be visible on the page. The button cannot be
  focused, so a screen reader may never reach a description attached to it.
- Set `aria-hidden="true"` on the spinning icon. The label already says what is happening.

## Correct example

```tsx
import { useState } from "react"
import { LoaderCircleIcon, TrashIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Example() {
  const [saving, setSaving] = useState(false)
  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        setSaving(true)
      }}
    >
      <Button type="submit" disabled={saving} focusableWhenDisabled>
        {saving && <LoaderCircleIcon data-icon="inline-start" className="animate-spin" aria-hidden="true" />}
        {saving ? "Saving changes" : "Save changes"}
      </Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="ghost" size="icon" aria-label="Delete draft">
        <TrashIcon />
      </Button>
    </form>
  )
}
```

## Incorrect example

Two main actions, vague labels, a button that does not send the form, and an icon with no name:

```tsx
<form>
  <Button>Submit</Button>
  <Button>Click here</Button>
  <Button size="icon"><TrashIcon /></Button>
</form>
```

Give the first one `type="submit"` and the label "Save changes". Make the second one `outline` and
name its action. Add an `aria-label` to the icon button.
