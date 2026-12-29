---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: a8bf1fbac9a00733
sourceHash: a552be5a81fba9d9
---

# toast

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows a short message about something that just happened. It appears at the edge of the screen and
goes away by itself.

`type` sets the icon: `success`, `info`, `warning`, `error`, or `loading`. Without a type, there is
no icon.

## Usage

### When to use

- An action that worked, when the page does not show it, such as "Link copied".
- A chance to undo, such as after deleting a message.

### When not to use

- For an error that people must fix. Use `alert` or `FieldError`, which stay.
- For a question. Use `alert-dialog`.
- For something that the page already shows, such as a result that takes the place of the page.

## States

| State | What people see | How to set it |
|---|---|---|
| Shown | A small panel at the bottom | `toast.add({ title: "Link copied" })` |
| With an action | A button in the panel | `actionProps: { children: "Undo", onClick: undo }` |
| Loading, then done | The text and icon change in the same panel | `toast.promise(promise, { loading, success, error })` |
| Gone | Nothing | Built in, after five seconds. `timeout: 0` keeps it until someone closes it |

## Import

```tsx
import {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
} from "@/components/ui/toast"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted-foreground`, `--destructive`, `--ring`, `--radius-2xl`, `--text-sm`, `--shadow-lg`, `--border-width`.

## Rules

- **TO1** **Must:** Put one `<Toaster />` in the layout of the app, not in each page. Without it, nothing appears. A screen in the repository of the design system has no layout, so it brings its own.
- **TO2** **Must:** Call `toast.add` with an object. `toast("Saved")` and `toast.success("Saved")` do not exist here.
- **TO3** **Must:** Keep the title to a few words that say what happened. Do not write only "Success".
- **TO4** **Must:** If it has an action, set `timeout: 10000` or more, and offer the same action elsewhere, such as in a list of archived messages. Close the toast when the action was done there.
- **TO5** **Must:** The action does not close the toast. Keep the id that `toast.add` returns, and call `toast.close(id)` in `onClick`.
- **TO6** **Must:** Do not show important information only in a toast. People may miss it.
- **TO7** **Advice:** Show one toast for one action, not one for each item.

## Accessibility

- The text is read out politely. For a serious error, set `priority: "high"`.
- F6 moves focus to the toasts, and pointing at one stops the clock. Both are built in.

## Correct example

```tsx
import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

export default function Example() {
  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          const id = toast.add({
            title: "Message deleted",
            timeout: 10000,
            actionProps: { children: "Undo", onClick: () => toast.close(id) },
          })
        }}
      >
        Delete message
      </Button>
      {/* Once, in the layout of the app. */}
      <Toaster />
    </>
  )
}
```

## Incorrect example

Calls from another library, and a message that says nothing:

```tsx
toast.success("Success!")
```

Use `toast.add({ type: "success", title: "Invitation sent" })`.
