---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# kbd

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows a key or a keyboard shortcut, so people can learn it while they work.

## Usage

### When to use

- In a sentence that explains a shortcut.
- In a `tooltip`, or beside an action in a search list.

### When not to use

- For code or commands. Use `InlineCode` from `typography`.
- In a menu. Use `DropdownMenuShortcut` or `MenubarShortcut`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | The key on a small quiet surface | Nothing to do |
| Several keys | Keys side by side | `KbdGroup` |

## Import

```tsx
import { Kbd, KbdGroup } from "@/components/ui/kbd"
```

## Variants and sizes

None.

## Tokens used

`--background`, `--muted`, `--muted-foreground`, `--radius-sm`, `--font-sans`, `--text-xs`.

## Rules

- **KB1** **Proposed must:** Put each key in its own `Kbd`, and keys that are pressed together in one `KbdGroup`.
- **KB2** **Proposed must:** Add the shortcut to the product yourself. `Kbd` only shows it.
- **KB3** **Proposed must:** Show the key that fits the person's computer, such as ⌘ on a Mac and Ctrl elsewhere.
- **KB4** **Advice:** Do not mention shortcuts on phones.

## Accessibility

- Signs such as ⌘ are read out differently or not at all. Say the key in words somewhere, such as in a list of shortcuts.

## Correct example

```tsx
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function Example() {
  return (
    <p>
      Press{" "}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>{" "}
      to search.
    </p>
  )
}
```

## Incorrect example

Two keys in one box:

```tsx
<Kbd>Ctrl + K</Kbd>
```

Use one `Kbd` for each key, inside `KbdGroup`.
