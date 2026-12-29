---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 03537fa8ed6a53a9
sourceHash: b7dd99bc0cdaf373
---

# dialog

## Status

Approved by the product owner on 2026-12-29.

## Summary

Asks for one short task or decision over the page. The page behind it is covered and cannot be used
until the dialog closes, so people deal with this one thing and then carry on where they were.

It has a title, an optional description, the content, and a row of buttons. It is up to 24rem wide
on larger screens, which suits a few fields or a sentence or two.

## Usage

### When to use

- Confirming something before it happens, above all before deleting.
- A short form that belongs to the page behind it, with up to about four fields.
- A quick task on one item, such as renaming or sharing it.

### When not to use

- For a long form or a task with many steps. Use a page.
- To say that something worked. Use `toast`.
- From inside another dialog. Put the content in the first one.
- Without being asked. A dialog must not open by itself when a page loads.
- For information that people may want to see while they work on the page.

## States

| State | What people see | How to set it |
|---|---|---|
| Closed | Nothing. The content is not on the page | The starting state |
| Open | The dialog in the middle, with the page behind it tinted and blurred. Focus moves inside | `DialogTrigger`, or `open` on `Dialog` |
| Closing | It fades out quickly. Focus returns to the trigger | Escape, a click outside, the close button, or `DialogClose` |
| Running | The main button shows its loading state. The dialog stays open | Not built in. Control `open`, and use the loading state in `button` |
| Error | A `FieldError` or a sentence in the `text-destructive` color, above the buttons | Not built in. Keep the dialog open |

## Import

```tsx
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted`, `--muted-foreground`, `--radius-xl`, `--font-heading`, `--text-sm`, `--text-base`, `--shadow-lg`, `--border-width`.

## Rules

- **D1** **Must:** Always include `DialogTitle`. Add `DialogDescription` when the title does not say everything.
- **D2** **Must:** Open it with `<DialogTrigger render={<Button />}>` and cancel with `<DialogClose render={<Button variant="outline" />}>`. Do not put a `Button` inside either one. One dialog for all rows of a list is the exception: put it once outside the list, without a trigger, and control `open` with the chosen row. Keep the row until the dialog has closed, so that its text does not change while it fades out.
- **D3** **Must:** In `DialogFooter`, put the cancel button first and the main action last.
- **D4** **Must:** Before deleting, name the item and what will be lost, use a `destructive` button, and repeat the action on it, such as "Delete project". Never use "OK" or "Yes".
- **D5** **Must:** For a form, put one `form` with `className="grid gap-4"` around the fields and `DialogFooter`, inside `DialogContent`.
- **D6** **Must:** Do not open a dialog from a dialog.
- **D7** **Must:** Open a dialog only when someone asks for it, not when a page loads.
- **D8** **Must:** If the action takes time or can fail, control `open` yourself. Close it only after the action worked, and show an error inside it.
- **D10** **Must:** If the action removes the button that opened the dialog, set `finalFocus` on `DialogContent` to something that stays, such as a ref on the heading of the list with `tabIndex={-1}`.
- **D9** **Advice:** Keep it short enough to fit the screen. It does not scroll by itself. If it must hold more, put `className="max-h-[60vh] overflow-y-auto"` on the element around the long part.

## Accessibility

- Focus moves into the dialog when it opens, stays inside, and returns to the trigger when it closes.
  Escape and a click outside close it. All of this is built in.
- The title and description are read out when it opens. If you set `showCloseButton={false}`, include another way to close it.

## Correct example

```tsx
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="destructive" />}>Delete project</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Northwind?</DialogTitle>
          <DialogDescription>Its 12 files will be deleted. This cannot be undone.</DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            setOpen(false)
          }}
        >
          <Field>
            <FieldLabel htmlFor="confirm-name">Type Northwind to confirm</FieldLabel>
            <Input id="confirm-name" autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit" variant="destructive" disabled={name !== "Northwind"}>
              Delete project
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
```

## Incorrect example

No title, a button inside a button, and a label that does not say what happens:

```tsx
<Dialog>
  <DialogTrigger><Button>Delete</Button></DialogTrigger>
  <DialogContent>
    <p>Are you sure?</p>
    <Button>Yes</Button>
  </DialogContent>
</Dialog>
```

Use `render` on the trigger, add `DialogTitle`, and label the button "Delete project".
