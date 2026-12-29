---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: e1c7d5777c6e0f65
sourceHash: 09475e81e15f15f9
---

# badge

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows a short label for a status, count, or category. People can scan it, but it does nothing when
pressed.

Use `secondary` for most labels, `default` for the one that matters most, `outline` for quiet ones,
and `destructive` for problems. `ghost` has no surface, and `link` is for a badge that opens a page.

## Usage

### When to use

- The status of an order, invoice, or person.
- A count beside a title or menu item.

### When not to use

- For an action. Use `button`.
- For a choice that people can turn on and off. Use `toggle`.
- For a sentence. Use text or `alert`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A small rounded label | `variant` |
| As a link | A slight change of color on hover, and a ring on focus | `render={<a href="..." />}` |
| Invalid | A red edge and ring | `aria-invalid`. Rarely needed |

## Import

```tsx
import { Badge, badgeVariants } from "@/components/ui/badge"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Badge` | `variant` | `default` (default), `secondary`, `destructive`, `outline`, `ghost`, `link` |

## Tokens used

`--foreground`, `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--muted`, `--muted-foreground`, `--destructive`, `--border`, `--ring`, `--brand-11`, `--radius-4xl`, `--text-xs`, `--border-width`.

## Rules

- **BA1** **Must:** Keep the text to one or two words, such as "Paid" or "3 new".
- **BA2** **Must:** Use the same variant for the same status everywhere in the product.
- **BA3** **Must:** Say the status in words. Do not rely on the color.
- **BA4** **Must:** Do not put `onClick` on a badge.
- **BA5** **Advice:** Use one or two badges for each item. More than that is noise.
- **BA6** **Advice:** Put an icon before the text with `data-icon="inline-start"`.

## Accessibility

- A badge is plain text for screen readers. If the number needs an explanation, write it out, such as "3 new orders".

## Correct example

```tsx
import { CheckIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function Example() {
  return (
    <p className="flex items-center gap-2">
      Invoice 2041
      <Badge variant="secondary">
        <CheckIcon data-icon="inline-start" aria-hidden="true" />
        Paid
      </Badge>
    </p>
  )
}
```

## Incorrect example

A badge used as a button, with a status that is only a color:

```tsx
<Badge variant="destructive" onClick={retry}>!</Badge>
```

Write the status, such as "Failed", and put the action in a `button` beside it.
