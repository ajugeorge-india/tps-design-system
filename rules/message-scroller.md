---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# message-scroller

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Holds a conversation that scrolls, and stays at the newest message while new text arrives. If
someone scrolls up to read, it stops following.

## Usage

### When to use

- A chat with new messages or an answer that grows.

### When not to use

- For a list or text that does not grow. Use `scroll-area`.

## States

| State | What people see | How to set it |
|---|---|---|
| At the end | It follows new messages | `autoScroll` on `MessageScrollerProvider` |
| Scrolled up | It stays where it is, and a round button leads back to the end | `MessageScrollerButton` |

## Import

```tsx
import {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "@/components/ui/message-scroller"
```

## Variants and sizes

`MessageScrollerButton` also takes `variant` and `size` from `Button`.

## Tokens used

`--background`, `--foreground`, `--muted`, `--border`.

## Rules

- **MS1** **Proposed must:** Put the parts in this order: `MessageScrollerProvider`, `MessageScroller`, `MessageScrollerViewport`, `MessageScrollerContent`, and one `MessageScrollerItem` for each message.
- **MS2** **Proposed must:** Give `MessageScroller` a height, or a parent that has one. Without it, nothing scrolls.
- **MS3** **Proposed must:** Give each `MessageScrollerItem` a `messageId` that does not change.
- **MS4** **Proposed must:** Give `MessageScrollerViewport` an `aria-label`, such as "Conversation".
- **MS5** **Proposed must:** Always include `MessageScrollerButton`.
- **MS6** **Advice:** In a chat with an assistant, set `scrollAnchor` on the person's own messages. The view then starts at their question.
- **MS7** **Advice:** To jump to a message, use `useMessageScroller` inside the provider.

## Accessibility

- New messages are read out. The conversation can be scrolled by keyboard. Both are built in.

## Correct example

```tsx
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/ui/message-scroller"

const messages = ["Hello", "Is the report ready?", "Yes, I sent it this morning."]

export default function Example() {
  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller className="h-64 rounded-lg border">
        <MessageScrollerViewport aria-label="Conversation" className="p-4">
          <MessageScrollerContent>
            {messages.map((text, index) => (
              <MessageScrollerItem key={index} messageId={`message-${index}`}>
                <Bubble variant="secondary">
                  <BubbleContent>{text}</BubbleContent>
                </Bubble>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}
```

## Incorrect example

Messages without the parts that make them scroll:

```tsx
<MessageScroller>
  <Bubble>Hello</Bubble>
</MessageScroller>
```

Add the provider, the viewport, the content, and an item for each message, and set a height.
