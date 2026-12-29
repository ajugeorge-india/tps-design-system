---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# typography

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Sets headings, paragraphs, lists, and quotes in the design system's type. It keeps the text sizes
the same on every page.

`Heading` has `level` 1 to 4. `Text` has `body` for reading, `lead` for the first paragraph, `small`
for details, and `muted` for quiet notes.

## Usage

### When to use

- Pages that people read, such as articles, help, and terms.
- The title and introduction of a page.

### When not to use

- For labels and help in a form. Use `field`.
- For titles in a card, dialog, or sheet. Use their own title parts.

## States

| State | What people see | How to set it |
|---|---|---|
| Heading | Large text in the heading font | `level` |
| Quiet text | Smaller or lighter text | `variant` on `Text` |
| Code in a sentence | The code font on a quiet surface | `InlineCode` |

## Import

```tsx
import {
  Heading,
  Text,
  List,
  Blockquote,
  InlineCode,
} from "@/components/ui/typography"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Heading` | `level` | `1`, `2`, `3`, `4` |
| `Text` | `variant` | `body` (default), `lead`, `small`, `muted` |

## Tokens used

`--muted`, `--muted-foreground`, `--radius-sm`, `--font-heading`, `--font-mono`, `--text-sm`, `--text-base`, `--text-lg`, `--text-xl`, `--text-2xl`, `--text-3xl`, `--text-4xl`, `--border-width`.

## Rules

- **TY1** **Proposed must:** Choose `level` by the structure of the page, not by the size. Use one level 1 on each page, and do not skip a level.
- **TY2** **Proposed must:** To change only the size, keep the `level` and add a class such as `text-xl`.
- **TY3** **Proposed must:** Put `li` elements directly in `List`.
- **TY4** **Proposed must:** Keep the lines of long text at most about 75 letters wide, with `className="max-w-prose"` around it.
- **TY5** **Advice:** Leave space with `gap-*` on the element around the text. The parts have no space of their own.
- **TY6** **Advice:** Use one `lead` paragraph at most.

## Accessibility

- Screen readers use the headings to move through the page, so their order matters.

## Correct example

```tsx
import { Heading, InlineCode, List, Text } from "@/components/ui/typography"

export default function Example() {
  return (
    <article className="flex max-w-prose flex-col gap-4">
      <Heading level={1}>Returns</Heading>
      <Text variant="lead">You can send anything back within 30 days.</Text>
      <Heading level={2}>What you need</Heading>
      <List>
        <li>The number of your order</li>
        <li>The original box</li>
      </List>
      <Text>
        Write the number on the box, such as <InlineCode>2041</InlineCode>.
      </Text>
    </article>
  )
}
```

## Incorrect example

Levels chosen by size:

```tsx
<Heading level={3}>Returns</Heading>
<Heading level={1}>What you need</Heading>
```

Start with level 1, use level 2 below it, and change the size with a class if needed.
