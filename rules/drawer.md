---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# drawer

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Opens a panel from an edge of the screen that people can swipe away. It suits touch screens.

`swipeDirection` sets the edge: `down` opens it at the bottom, `up` at the top, and `left` and
`right` at the sides.

## Usage

### When to use

- Filters or a short list of choices on a phone.
- Details of one item, while the page stays in view behind it.

### When not to use

- For a side task on a desktop. Use `sheet`, which has no swiping.
- For a question or a short form. Use `dialog`.
- For navigation. Use `sidebar`, which turns into a panel on phones by itself.

## States

| State | What people see | How to set it |
|---|---|---|
| Closed | Nothing | The starting state |
| Open | The panel at its edge, with the page behind it covered | `DrawerTrigger`, or `open` on `Drawer` |
| Being swiped | The panel follows the finger | Built in |
| With a handle | A short bar that shows it can be swiped | `showSwipeHandle` on `Drawer` |

## Import

```tsx
import {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerSwipeHandle,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Drawer` | `swipeDirection` | `up`, `right`, `down` (default), `left` |

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted`, `--muted-foreground`, `--radius-xl`, `--font-heading`, `--text-sm`, `--text-base`, `--shadow-lg`, `--border-width`.

## Rules

- **DR1** **Proposed must:** Always include `DrawerTitle`.
- **DR2** **Proposed must:** Include a visible way to close it, with `DrawerClose`. Not everyone can swipe.
- **DR3** **Proposed must:** Open it with `<DrawerTrigger render={<Button variant="outline" />}>`. Do not put a `Button` inside the trigger.
- **DR4** **Proposed must:** At the bottom edge, set `showSwipeHandle`.
- **DR5** **Advice:** Put the main action in `DrawerFooter`, where a thumb can reach it.

## Accessibility

- Focus moves into the panel, stays inside, and returns to the trigger. Escape closes it. All of this is built in.

## Correct example

```tsx
import { Button } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

export default function Example() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>Filters</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Choose which orders to show.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Show orders</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
```

## Incorrect example

No title, and no way out except swiping:

```tsx
<Drawer>
  <DrawerTrigger><Button>Filters</Button></DrawerTrigger>
  <DrawerContent>...</DrawerContent>
</Drawer>
```

Use `render` on the trigger, and add `DrawerTitle` and `DrawerClose`.
