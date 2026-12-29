---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# scroll-area

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Gives a part of the page its own scrolling, with thin scrollbars that look the same in every
browser.

## Usage

### When to use

- A long list in a panel or menu.
- A wide row that scrolls sideways.

### When not to use

- For the page itself. Let the browser scroll it.
- For a conversation. Use `message-scroller`.
- For a wide table. `table` scrolls by itself.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A thin bar at the side when there is more to see | Built in |
| Sideways | A bar at the bottom | `<ScrollBar orientation="horizontal" />` inside `ScrollArea` |
| Focused | A ring around the area | Built in |

## Import

```tsx
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `ScrollBar` | `orientation` | `horizontal`, `vertical` (default) |

## Tokens used

`--border`, `--ring`, `--border-width`.

## Rules

- **SA1** **Proposed must:** Give `ScrollArea` a height, such as `className="h-72"`. Without it, nothing scrolls.
- **SA2** **Proposed must:** For scrolling sideways, add a `ScrollBar`, and give the content `className="w-max"`.
- **SA3** **Proposed must:** Do not put one scroll area in another that scrolls the same way.
- **SA4** **Advice:** Let the last visible item be cut off, so that people see there is more.

## Accessibility

- The area can be reached and scrolled by keyboard. This is built in.

## Correct example

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

const names = Array.from({ length: 20 }, (_, index) => `Version ${20 - index}`)

export default function Example() {
  return (
    <ScrollArea className="h-48 w-56 rounded-lg border">
      <ul className="flex flex-col gap-2 p-4">
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </ScrollArea>
  )
}
```

## Incorrect example

An area that grows with its content:

```tsx
<ScrollArea>
  <ul>...</ul>
</ScrollArea>
```

Set a height on `ScrollArea`.
