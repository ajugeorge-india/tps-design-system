---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# hover-card

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows a small preview when someone points at a link or moves focus to it. It saves a visit to the
page behind the link.

## Usage

### When to use

- A preview of a person or project behind a link.

### When not to use

- For anything that people need. It does not open on touch screens.
- For a short hint about a button. Use `tooltip`.
- For content with buttons or fields. Use `popover`.

## States

| State | What people see | How to set it |
|---|---|---|
| Closed | Only the link | The starting state |
| Open | The card near the link, after a short wait | Pointing at the link, or keyboard focus |

## Import

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--radius-lg`, `--text-sm`, `--shadow-md`, `--border-width`.

## Rules

- **HC1** **Proposed must:** Use a link with a real address as `HoverCardTrigger`. Pressing it must open the page.
- **HC2** **Proposed must:** Show only what is also on the page behind the link.
- **HC3** **Proposed must:** Do not put buttons or fields in it.
- **HC4** **Advice:** Keep it to a picture and two or three short lines.

## Accessibility

- Escape closes it. Keyboard focus on the link opens it. Both are built in.
- Screen readers do not hear the content. The link text must be clear without it.

## Correct example

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function Example() {
  return (
    <p>
      Written by{" "}
      <HoverCard>
        <HoverCardTrigger href="/people/ana" className="font-medium underline underline-offset-4">
          Ana Kovač
        </HoverCardTrigger>
        <HoverCardContent>
          <p className="font-medium">Ana Kovač</p>
          <p className="text-muted-foreground">Designer in Zagreb</p>
        </HoverCardContent>
      </HoverCard>
    </p>
  )
}
```

## Incorrect example

An action that people on a phone can never reach:

```tsx
<HoverCard>
  <HoverCardTrigger>Ana Kovač</HoverCardTrigger>
  <HoverCardContent><Button>Invite</Button></HoverCardContent>
</HoverCard>
```

Give the trigger an `href`, and put the action on the page or in a `popover`.
