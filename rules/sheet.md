---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# sheet

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Opens a panel at the edge of the screen for a task beside the page. It has more room than a dialog.

`side` sets the edge. Use `right`, the default, for editing and details, `left` for navigation, and
`top` or `bottom` for a wide, low panel.

## Usage

### When to use

- Editing or viewing one item from a list.
- Navigation on a phone.

### When not to use

- For a short question. Use `alert-dialog` or `dialog`.
- For a panel that people swipe on a phone. Use `drawer`.
- For content that people need beside the page while they work. Use `resizable` or a column.

## States

| State | What people see | How to set it |
|---|---|---|
| Closed | Nothing | The starting state |
| Open | The panel at its edge, with the page behind it covered | `SheetTrigger`, or `open` on `Sheet` |
| Saving | The button shows its loading state | Not built in. Control `open`, and use the loading state in `button` |

## Import

```tsx
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `SheetContent` | `side` | `top`, `right` (default), `bottom`, `left` |

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted-foreground`, `--font-heading`, `--text-sm`, `--text-base`, `--shadow-lg`, `--border-width`.

## Rules

- **SH1** **Proposed must:** Always include `SheetTitle`.
- **SH2** **Proposed must:** Open it with `<SheetTrigger render={<Button variant="outline" />}>`. Do not put a `Button` inside the trigger.
- **SH3** **Proposed must:** Put the content between `SheetHeader` and `SheetFooter`, with `className="px-4"`. The content has no space of its own.
- **SH4** **Proposed must:** Put the main action in `SheetFooter`.
- **SH5** **Proposed must:** If closing it would lose changes, ask first with `alert-dialog`.
- **SH6** **Advice:** Make long content scroll with `className="flex-1 overflow-y-auto px-4"` on the element around it.

## Accessibility

- Focus moves into the panel, stays inside, and returns to the trigger. Escape and a click outside close it. All of this is built in.

## Correct example

```tsx
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Edit profile</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>Other people see this name.</SheetDescription>
        </SheetHeader>
        <form id="profile" className="px-4">
          <Field>
            <FieldLabel htmlFor="profile-name">Name</FieldLabel>
            <Input id="profile-name" autoComplete="name" />
          </Field>
        </form>
        <SheetFooter>
          <Button type="submit" form="profile">
            Save changes
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
```

## Incorrect example

No title, and content that touches the edge:

```tsx
<Sheet>
  <SheetTrigger><Button>Edit</Button></SheetTrigger>
  <SheetContent><Input /></SheetContent>
</Sheet>
```

Use `render` on the trigger, add `SheetTitle`, and put the fields in an element with `px-4`.
