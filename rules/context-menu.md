---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# context-menu

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Opens a menu of actions where someone right-clicks or presses for a long time. It is a shortcut for
people who expect it, as in a file manager.

## Usage

### When to use

- Actions on an item in a canvas, a file list, or a table row.

### When not to use

- As the only way to reach an action. Many people never right-click. Offer the same actions in a `dropdown-menu`.
- For navigation. Use links.
- On normal text, where people expect the browser's own menu.

## States

| State | What people see | How to set it |
|---|---|---|
| Open | The menu beside the pointer | Right-click, a long press, or the menu key |
| Marked item | A quiet surface | Built in |
| Disabled item | Half transparent | `disabled` on `ContextMenuItem` |
| Dangerous item | The error color | `variant="destructive"` |
| Checked item | A check on the side | `ContextMenuCheckboxItem` or `ContextMenuRadioItem` |

## Import

```tsx
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
} from "@/components/ui/context-menu"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `ContextMenuItem` | `variant` | `default` (default), `destructive` |

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--destructive`, `--border`, `--radius-md`, `--radius-lg`, `--text-xs`, `--text-sm`, `--shadow-md`, `--shadow-lg`, `--border-width`.

## Rules

- **CN1** **Proposed must:** Put `ContextMenuLabel` inside a `ContextMenuGroup` or `ContextMenuRadioGroup`. It does not work outside one.
- **CN2** **Proposed must:** Use `onClick` on `ContextMenuItem`. There is no `onSelect`.
- **CN3** **Proposed must:** Put the action that deletes last, after a `ContextMenuSeparator`, with `variant="destructive"`.
- **CN4** **Proposed must:** Make every action in this menu available somewhere else too.
- **CN5** **Advice:** Keep it to about eight items, and use at most one level of submenus.

## Accessibility

- The arrow keys move, Enter runs, and Escape closes the menu. All of this is built in.

## Correct example

```tsx
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu"

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-24 items-center justify-center rounded-lg border">
        Contract.pdf
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem>Download</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
```

## Incorrect example

A label outside a group, and an event that does not exist:

```tsx
<ContextMenuContent>
  <ContextMenuLabel>File</ContextMenuLabel>
  <ContextMenuItem onSelect={rename}>Rename</ContextMenuItem>
</ContextMenuContent>
```

Put the label and items in a `ContextMenuGroup`, and use `onClick`.
