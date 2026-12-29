---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# marker

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows a small line between messages or events, such as a date or "Ana joined". It is quieter than a
message.

`default` is a plain line of text, `separator` draws a line on both sides, and `border` draws one
below.

## Usage

### When to use

- A new day in a conversation.
- Something that happened between messages, such as a changed title.

### When not to use

- For a line without text. Use `separator`.
- For a status label. Use `badge`.
- For the steps of an assistant. Use `trace`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | Quiet text, with an optional icon | `variant` |
| Pressable | The text gets darker on hover | `render={<button type="button" />}` or a link |

## Import

```tsx
import {
  Marker,
  MarkerIcon,
  MarkerContent,
  markerVariants,
} from "@/components/ui/marker"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Marker` | `variant` | `default` (default), `separator`, `border` |

## Tokens used

`--foreground`, `--muted-foreground`, `--border`, `--text-sm`, `--border-width`.

## Rules

- **MK1** **Proposed must:** Keep it to a few words in `MarkerContent`.
- **MK2** **Proposed must:** Use one variant for the same kind of event everywhere.
- **MK3** **Advice:** Use `separator` for dates, and `default` for events.

## Accessibility

- `MarkerIcon` is hidden from screen readers, so the text must be clear without it.

## Correct example

```tsx
import { Marker, MarkerContent } from "@/components/ui/marker"

export default function Example() {
  return (
    <Marker variant="separator">
      <MarkerContent>Monday, 8 June</MarkerContent>
    </Marker>
  )
}
```

## Incorrect example

An icon with no text:

```tsx
<Marker>
  <MarkerIcon><CheckIcon /></MarkerIcon>
</Marker>
```

Add `MarkerContent`, such as "Sent".
