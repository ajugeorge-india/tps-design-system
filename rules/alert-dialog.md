---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# alert-dialog

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Asks a question that must be answered before the person can go on. Unlike `dialog`, a click outside
does not close it, so nobody skips it by accident.

Use `default` for most questions, and `sm` for one short sentence with two buttons of equal width.

## Usage

### When to use

- Before deleting something that cannot be brought back.
- Before leaving a page with changes that are not saved.
- Before an action that costs money or reaches other people.

### When not to use

- For actions that can be undone. Do them at once and offer "Undo" in a `toast`.
- For a form or a longer task. Use `dialog`.
- To show information without a choice. Use `alert` or `dialog`.

## States

| State | What people see | How to set it |
|---|---|---|
| Closed | Nothing | The starting state |
| Open | The question in the middle, with the page behind it covered | `AlertDialogTrigger`, or `open` on `AlertDialog` |
| Running | The action button shows its loading state | Not built in. Control `open`, and use the loading state in `button` |
| Error | A sentence in the `text-destructive` color above the buttons | Not built in. Keep it open |

## Import

```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `AlertDialogContent` | `size` | `default` (default), `sm` |

`AlertDialogAction` also takes `variant` and `size` from `Button`.
`AlertDialogCancel` also takes `variant` and `size` from `Button`.

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted`, `--muted-foreground`, `--radius-md`, `--radius-xl`, `--font-heading`, `--text-sm`, `--text-base`, `--shadow-lg`, `--border-width`.

## Rules

- **AD1** **Proposed must:** Always include `AlertDialogTitle` and `AlertDialogDescription`. The title is the question, and the description says what will be lost.
- **AD2** **Proposed must:** Name the thing and repeat the action on the button, such as "Delete project". Never use "OK" or "Yes".
- **AD3** **Proposed must:** Put `AlertDialogCancel` first and `AlertDialogAction` last in `AlertDialogFooter`.
- **AD4** **Proposed must:** Set `variant="destructive"` on `AlertDialogAction` when it deletes something.
- **AD5** **Proposed must:** `AlertDialogAction` does not close the dialog. Control `open`, and close it after the action worked.
- **AD6** **Advice:** Use `AlertDialogMedia` with one icon only when it helps people see at once what the question is about.

## Accessibility

- Focus moves into the dialog and returns to the trigger. Escape cancels. Both are built in.
- The title and description are read out when it opens.

## Correct example

```tsx
import { useState } from "react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="destructive" />}>Delete project</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Northwind?</AlertDialogTitle>
          <AlertDialogDescription>Its 12 files are deleted too. You cannot undo this.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep project</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => setOpen(false)}>
            Delete project
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

## Incorrect example

A question without details, and labels that do not say what happens:

```tsx
<AlertDialogContent>
  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
  <AlertDialogAction>Yes</AlertDialogAction>
  <AlertDialogCancel>No</AlertDialogCancel>
</AlertDialogContent>
```

Name the project and what is lost, put the cancel button first, and label the action "Delete
project".
