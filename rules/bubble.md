---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# bubble

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Holds the text of one message in a conversation. Its side and color show who wrote it.

Use `default` with `align="end"` for the person's own messages, and `secondary` with `align="start"`
for others. `ghost` has no surface and fits long answers from an assistant. `destructive` marks a
message that failed. `muted`, `tinted`, and `outline` are other quiet looks.

## Usage

### When to use

- Chat between people, or with an assistant.

### When not to use

- For comments on a document or a task. Use `item` or `card`.
- For a notice from the product. Use `alert` or `toast`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | Text on a colored surface | `variant` |
| Pressable | The surface changes a little on hover | `render={<button type="button" />}` on `BubbleContent` |
| With reactions | Small reactions on the edge | `BubbleReactions` |
| Failed | The error color | `variant="destructive"`, with the reason in `MessageFooter` |

## Import

```tsx
import {
  BubbleGroup,
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "@/components/ui/bubble"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Bubble` | `variant` | `default` (default), `secondary`, `muted`, `tinted`, `outline`, `ghost`, `destructive` |
| `Bubble` | `align` | `start` (default), `end` |
| `BubbleReactions` | `align` | `start`, `end` (default) |
| `BubbleReactions` | `side` | `top`, `bottom` (default) |

## Tokens used

`--background`, `--foreground`, `--card`, `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--muted`, `--destructive`, `--border`, `--input`, `--ring`, `--radius-xl`, `--text-sm`, `--border-width`.

## Rules

- **BU1** **Proposed must:** Put the text in `BubbleContent`, and put `Bubble` inside `MessageContent` of `message`.
- **BU2** **Proposed must:** Use one variant for each side of the conversation, on all pages.
- **BU3** **Proposed must:** Leave free space above or below a bubble with reactions, because they hang over its edge.
- **BU4** **Advice:** Join short messages from the same person in `BubbleGroup`.

## Accessibility

- The side and the color do not tell a screen reader who wrote the message. Show the name in `MessageHeader`.
- Give an emoji `role="img"` and an `aria-label`.

## Correct example

```tsx
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"
import { Message, MessageContent, MessageHeader } from "@/components/ui/message"

export default function Example() {
  return (
    <Message align="start">
      <MessageContent>
        <MessageHeader>Ana Kovač</MessageHeader>
        <BubbleGroup>
          <Bubble variant="secondary">
            <BubbleContent>Is the report ready?</BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>I need it before the meeting.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </MessageContent>
    </Message>
  )
}
```

## Incorrect example

Text directly in the bubble, with nothing that says who wrote it:

```tsx
<Bubble align="end">Is the report ready?</Bubble>
```

Put the text in `BubbleContent`, and the bubble in a `message` with a name.
