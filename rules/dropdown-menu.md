---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: faa17bf97cfe8951
sourceHash: 24034272a5cb8eb3
---

# dropdown-menu

## Status

Approved by the product owner on 2026-12-29.

## Summary

Opens a list of actions from a button. It keeps actions that are used less often out of the way.

## Usage

### When to use

- More actions on an item, behind a button with three dots.
- The account menu.
- A few view options that can be checked.

### When not to use

- To pick a value in a form. Use `select`.
- For one or two actions. Show them as buttons.
- For site navigation. Use `navigation-menu` or `sidebar`.

## States

| State | What people see | How to set it |
|---|---|---|
| Open | The list below the button | `DropdownMenuTrigger` |
| Marked item | A quiet surface | Built in |
| Disabled item | Half transparent | `disabled` on `DropdownMenuItem` |
| Dangerous item | The error color | `variant="destructive"` |
| Checked item | A check on the side | `DropdownMenuCheckboxItem`, or `DropdownMenuRadioItem` in a `DropdownMenuRadioGroup` |

## Import

```tsx
import {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `DropdownMenuItem` | `variant` | `default` (default), `destructive` |

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--destructive`, `--border`, `--radius-md`, `--radius-lg`, `--text-xs`, `--text-sm`, `--shadow-md`, `--shadow-lg`, `--border-width`.

## Rules

- **DM1** **Must:** Open it with `<DropdownMenuTrigger render={<Button variant="outline" />}>`. Do not put a `Button` inside the trigger.
- **DM2** **Must:** Put `DropdownMenuLabel` inside a `DropdownMenuGroup` or `DropdownMenuRadioGroup`. It does not work outside one.
- **DM3** **Must:** Use `onClick` on `DropdownMenuItem`. There is no `onSelect`.
- **DM4** **Must:** Put the action that deletes last, after a `DropdownMenuSeparator`, with `variant="destructive"`.
- **DM5** **Must:** For an item that opens a page, use `render={<a href="/settings" />}` on `DropdownMenuItem`.
- **DM6** **Must:** Give a trigger that shows only an icon an `aria-label` that names the item, such as "Actions for Contract.pdf".
- **DM7** **Advice:** Start each label with a verb, and keep the menu to about eight items.
- **DM8** **Advice:** Set a width on `DropdownMenuContent`, such as `className="w-48"`, when the button is narrow.

## Accessibility

- The arrow keys move, a letter jumps to an item, Enter runs, and Escape closes the menu. All of this is built in.

## Correct example

```tsx
import { EllipsisIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Actions for Contract.pdf" />}>
        <EllipsisIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48" align="end">
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Download</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

## Incorrect example

A button in a button, and an event that does not exist:

```tsx
<DropdownMenu>
  <DropdownMenuTrigger><Button><EllipsisIcon /></Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem onSelect={rename}>Rename</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

Use `render` on the trigger, give it an `aria-label`, and use `onClick`.
