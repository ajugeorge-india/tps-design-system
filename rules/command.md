---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# command

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Lets people search for an action or a page by typing its name. It is fast for people who know the
product well.

Show it in `CommandDialog`, opened with a shortcut such as Ctrl+K, or directly on a page.

## Usage

### When to use

- A search over the actions and pages of the whole product.
- A long list of actions in a panel.

### When not to use

- To pick a value in a form. Use `combobox`.
- For a few actions on one thing. Use `dropdown-menu`.
- As the only way to reach an action. New people do not know it is there.

## States

| State | What people see | How to set it |
|---|---|---|
| Marked | The item that Enter runs has a quiet surface | Built in |
| Nothing found | A short sentence | `CommandEmpty` |
| Disabled item | Half transparent | `disabled` on `CommandItem` |
| Open in a dialog | The list over the page | `open` and `onOpenChange` on `CommandDialog` |

## Import

```tsx
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from "@/components/ui/command"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted`, `--muted-foreground`, `--border`, `--input`, `--radius-sm`, `--radius-lg`, `--radius-xl`, `--text-xs`, `--text-sm`.

## Rules

- **CM1** **Proposed must:** Put `Command` inside `CommandDialog`. The dialog does not add it.
- **CM2** **Proposed must:** Set `title` and `description` on `CommandDialog`. They are read out, but not shown.
- **CM3** **Proposed must:** Run the action in `onSelect` on `CommandItem`, and then close the dialog.
- **CM4** **Proposed must:** Always include `CommandEmpty`.
- **CM5** **Proposed must:** Put related items in a `CommandGroup` with a `heading`.
- **CM6** **Advice:** Show the shortcut of an action in `CommandShortcut`. It is only text, so add the shortcut yourself.
- **CM7** **Advice:** On a page, set `defaultValue="none"` on `Command`. Otherwise the page scrolls to it when it loads.

## Accessibility

- The arrow keys move, Enter runs, and Escape closes the dialog. All of this is built in.
- When `Command` is on a page, set `label` to name it.

## Correct example

```tsx
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Search actions
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Actions" description="Search for an action">
        <Command>
          <CommandInput placeholder="Search for an action" />
          <CommandList>
            <CommandEmpty>Nothing found.</CommandEmpty>
            <CommandGroup heading="Go to">
              <CommandItem onSelect={() => setOpen(false)}>Calendar</CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>Settings</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
```

## Incorrect example

A dialog without a command inside, and clicks that the keyboard does not trigger:

```tsx
<CommandDialog open={open}>
  <CommandInput />
  <CommandItem onClick={openCalendar}>Calendar</CommandItem>
</CommandDialog>
```

Put the parts in `Command` and `CommandList`, and use `onSelect`.
