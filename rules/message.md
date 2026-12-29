---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# message

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Lays out one message in a conversation: the picture, the name, the text, and small details.

Use `align="end"` for the person's own messages, and `start` for everyone else.

## Usage

### When to use

- Chat between people, or with an assistant.

### When not to use

- For comments on a document. Use `item`.
- For a notice from the product. Use `alert`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | The picture at the side, and the content beside it | Nothing to do |
| Own message | Everything on the right | `align="end"` |
| Failed | The reason below the text | Not built in. Use a `destructive` `Bubble`, and write the reason in `MessageFooter` |

## Import

```tsx
import {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Message` | `align` | `start` (default), `end` |

## Tokens used

`--muted`, `--muted-foreground`, `--text-xs`, `--text-sm`.

## Rules

- **ME1** **Proposed must:** Put the text in a `Bubble` inside `MessageContent`, and set the same `align` on `Message` and `Bubble`.
- **ME2** **Proposed must:** Show the name in `MessageHeader` for messages from others.
- **ME3** **Proposed must:** Put details such as "Read" or the time in `MessageFooter`.
- **ME4** **Advice:** Join messages that follow each other from one person in `MessageGroup`, with the picture on the last one only.

## Accessibility

- The side does not tell a screen reader who wrote a message. The name does.

## Correct example

```tsx
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message"

export default function Example() {
  return (
    <MessageGroup>
      <Message align="start">
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AK</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Ana Kovač</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>Is the report ready?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble align="end">
            <BubbleContent>Yes, I sent it this morning.</BubbleContent>
          </Bubble>
          <MessageFooter>Read</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}
```

## Incorrect example

Text without a bubble, and no name:

```tsx
<Message>
  <MessageContent>Is the report ready?</MessageContent>
</Message>
```

Add `MessageHeader` with the name, and put the text in a `Bubble`.
