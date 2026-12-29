---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# menubar

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows a row of menus across the top of an app, as in a desktop program. It suits tools with many
commands.

## Usage

### When to use

- An editor for text, images, or data, with menus such as File, Edit, and View.

### When not to use

- For a website or a simple app. Use `navigation-menu` or `sidebar`.
- For one menu. Use `dropdown-menu`.

## States

| State | What people see | How to set it |
|---|---|---|
| Open | The list below its name. Pointing at the next name opens that one | Built in |
| Disabled item | Half transparent | `disabled` on `MenubarItem` |
| Dangerous item | The error color | `variant="destructive"` |
| Checked item | A check on the side | `MenubarCheckboxItem`, or `MenubarRadioItem` in a `MenubarRadioGroup` |

## Import

```tsx
import {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
} from "@/components/ui/menubar"
```

## Variants and sizes

`MenubarItem` also takes `variant` from `DropdownMenuItem`.

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--destructive`, `--border`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--text-xs`, `--text-sm`, `--shadow-md`, `--shadow-lg`, `--border-width`.

## Rules

- **MB1** **Proposed must:** Put each menu in a `MenubarMenu` with one `MenubarTrigger` and one `MenubarContent`.
- **MB2** **Proposed must:** Put `MenubarLabel` inside a `MenubarGroup` or `MenubarRadioGroup`. It does not work outside one.
- **MB3** **Proposed must:** Use `onClick` on `MenubarItem`. There is no `onSelect`.
- **MB4** **Proposed must:** Add the shortcuts yourself. `MenubarShortcut` only shows them.
- **MB5** **Advice:** Use names that people know, such as File, Edit, and View, in that order.

## Accessibility

- The left and right arrow keys move between menus, and up and down inside one. All of this is built in.

## Correct example

```tsx
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "@/components/ui/menubar"

export default function Example() {
  return (
    <Menubar aria-label="Editor">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New file</MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">Delete</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem defaultChecked>Show ruler</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
```

## Incorrect example

Items outside a menu:

```tsx
<Menubar>
  <MenubarTrigger>File</MenubarTrigger>
  <MenubarItem onSelect={create}>New file</MenubarItem>
</Menubar>
```

Put the trigger and `MenubarContent` in a `MenubarMenu`, and use `onClick`.
