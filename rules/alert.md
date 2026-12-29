---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 404e04bdc5d8fb98
sourceHash: 7654c72364563580
---

# alert

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows a message in the page that needs attention. It stays until its cause is gone, and it sits
close to what it is about.

Use `default` for useful information, and `destructive` when something failed or needs to be fixed.

## Usage

### When to use

- Something failed and the person can fix it, such as a declined card.
- A state that affects the whole page or section, such as a trial that ends soon.

### When not to use

- For an error in one field. Use `FieldError` from `field`.
- To say that an action worked. Use `toast`. If the result takes the place of the page, such as after an order, show a heading, a sentence, and a link to the next step.
- For a question that must be answered. Use `alert-dialog`.
- For permanent help text. Write it on the page.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A box with an edge, an optional icon, a title, and text | Nothing to do |
| Destructive | The icon and text in the error color | `variant="destructive"` |
| With an action | A small button in the top corner | `AlertAction` |
| Closed | Nothing | Not built in. Stop showing the alert |

## Import

```tsx
import {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertAction,
} from "@/components/ui/alert"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Alert` | `variant` | `default` (default), `destructive` |

## Tokens used

`--foreground`, `--card`, `--card-foreground`, `--muted-foreground`, `--destructive`, `--radius-lg`, `--text-sm`, `--border-width`.

## Rules

- **AL1** **Must:** Say in `AlertTitle` what happened, and in `AlertDescription` what to do next.
- **AL2** **Must:** Put the alert above the content it is about, not at the bottom of the page.
- **AL3** **Must:** Use `destructive` only for problems. Do not use it to draw attention to news.
- **AL4** **Must:** Do not stack more than two alerts. Join the messages into one.
- **AL6** **Must:** Keep the button in `AlertAction` to one, with two or three words. Put more or longer buttons below the alert.
- **AL7** **Must:** Take an alert or its count away when its cause is gone, also before the form is sent again.
- **AL5** **Advice:** Put an icon first, directly inside `Alert`, so that the text lines up beside it.

## Accessibility

- `Alert` is read out as soon as it appears. If the message is there when the page loads and is not urgent, set `role="status"` on it.
- The color is not enough. The title must say that something is wrong.

## Correct example

```tsx
import { CircleAlertIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function Example() {
  return (
    <Alert variant="destructive">
      <CircleAlertIcon aria-hidden="true" />
      <AlertTitle>Your card was declined</AlertTitle>
      <AlertDescription>Check the card number, or use another card.</AlertDescription>
    </Alert>
  )
}
```

## Incorrect example

An alert that names no problem and no next step:

```tsx
<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong!</AlertDescription>
</Alert>
```

Say what failed and how to fix it.
