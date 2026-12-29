---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# trace

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows the steps an assistant took, with the state of each one. People can follow what happened
without reading all of it.

## Usage

### When to use

- The work of an assistant above its answer.
- The steps of a longer automatic task.

### When not to use

- For the answer itself. Use `message`.
- For a history of changes by people. Use `item`.
- For the steps that a person must do. Use a list or `questionnaire`.

## States

| State | What people see | How to set it |
|---|---|---|
| Done | Quiet text with an icon | Nothing to do |
| Running | A title that shimmers | `status="running"`, with `Spinner` in `TraceIcon` |
| Waiting | Quiet text, the same as done | `status="pending"`. Only the icon shows the difference, so use `ClockIcon` |
| Failed | The error color | `status="error"` |
| With details | A step that opens | `TraceCollapsible` |

## Import

```tsx
import {
  Trace,
  TraceLine,
  TraceIcon,
  TraceTitle,
  TraceDescription,
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceCollapsibleContent,
} from "@/components/ui/trace"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `TraceLine` | `status` | `running`, `error`, `pending` |

## Tokens used

`--foreground`, `--muted-foreground`, `--destructive`, `--ring`, `--radius-md`, `--text-sm`, `--spacing`, `--border-width`.

## Rules

- **TR1** **Proposed must:** Write each step as a short sentence that says what was done, such as "Searched the documents".
- **TR2** **Proposed must:** Give every step an icon that fits its state. Two states look the same without it.
- **TR3** **Proposed must:** For a failed step, say what failed in the title, and put the message in `TraceCollapsibleContent`.
- **TR4** **Proposed must:** If you set `open` on `TraceCollapsible`, also set `onOpenChange`.
- **TR5** **Advice:** Put results such as "3 results" in `TraceDescription`.
- **TR6** **Advice:** Join steps into one that opens when there are more than about five.

## Accessibility

- Steps that open are buttons that work by keyboard. This is built in.
- Add `aria-hidden="true"` to icons, and make the state clear in the text.

## Correct example

```tsx
import { SearchIcon } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceDescription, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace"

export default function Example() {
  return (
    <Trace>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <SearchIcon aria-hidden="true" />
            </TraceIcon>
            <TraceTitle>Searched the documents</TraceTitle>
            <TraceDescription>3 results</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>The answer is in the second document.</TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine status="running">
        <TraceIcon>
          <Spinner aria-hidden="true" />
        </TraceIcon>
        <TraceTitle>Writing the summary</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
```

## Incorrect example

Steps that do not say what happened:

```tsx
<Trace>
  <TraceLine status="error">Step 2</TraceLine>
</Trace>
```

Add an icon and a `TraceTitle`, such as "Could not open the file".
