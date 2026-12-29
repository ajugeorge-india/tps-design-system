---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 92efe25f44a61b80
sourceHash: d752f4bd92525c4b
---

# item

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows one thing in a row, with media, text, and actions. It is the building block for simple lists.

Use `default` in a plain list, `outline` for rows that stand apart, and `muted` for a quiet surface.
The sizes `default`, `sm`, and `xs` set how close the rows are.

## Usage

### When to use

- A list of people, files, or settings.
- A row that opens a page.

### When not to use

- For records with several columns to compare. Use `table`.
- For content with its own sections. Use `card`.
- For actions in a menu. Use `dropdown-menu`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A row with space around it | Nothing to do |
| Link | A quiet surface on hover, and a ring on focus | `render={<a href="..." />}` |
| With actions | Buttons at the end of the row | `ItemActions` |

## Import

```tsx
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
} from "@/components/ui/item"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Item` | `variant` | `default` (default), `outline`, `muted` |
| `Item` | `size` | `default` (default), `sm`, `xs` |
| `ItemMedia` | `variant` | `default` (default), `icon`, `image` |

`ItemSeparator` also takes `orientation` from `Separator`.

## Tokens used

`--muted`, `--muted-foreground`, `--border`, `--ring`, `--brand-11`, `--radius-sm`, `--radius-lg`, `--text-xs`, `--text-sm`, `--border-width`.

## Rules

- **IT1** **Must:** Put the text in `ItemTitle` and `ItemDescription` inside `ItemContent`. Put a value at the end of the row, such as a price, a date, or a badge, in `ItemActions`.
- **IT2** **Must:** In `ItemGroup`, give each `Item` `role="listitem"`. If the item is a link, put it in `<div role="listitem">`.
- **IT3** **Must:** Make the whole row a link with `render`, or put buttons in `ItemActions`, but not both.
- **IT4** **Must:** Give each button in `ItemActions` a name that includes the item, such as "Remove Ana Kovač". If the button shows text, start the name with exactly that text.
- **IT7** **Must:** When an action removes the row, move the focus to the next row, or to the heading of the list. Otherwise people who use a keyboard lose their place.
- **IT5** **Advice:** Use `ItemSeparator` between `default` items. Items with an edge need none.
- **IT6** **Advice:** Keep `ItemDescription` to one line. It is cut off after two.

## Accessibility

- `ItemGroup` is a list for screen readers. It says how many items there are only when each one is a list item.

## Correct example

```tsx
import { FileTextIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"

export default function Example() {
  return (
    <ItemGroup>
      <Item role="listitem" variant="outline">
        <ItemMedia variant="icon">
          <FileTextIcon aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Contract.pdf</ItemTitle>
          <ItemDescription>Added by Ana Kovač</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm" aria-label="Download Contract.pdf">
            Download
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  )
}
```

## Incorrect example

A button inside a link:

```tsx
<Item render={<a href="/files/1" />}>
  <ItemTitle>Contract.pdf</ItemTitle>
  <ItemActions><Button>Delete</Button></ItemActions>
</Item>
```

Make only the title a link, or leave out the button.
