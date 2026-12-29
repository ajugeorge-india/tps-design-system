---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 5a01d7c3053dc85d
sourceHash: ae6376d53efe0425
---

# progress

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows how much of a task is done, as a bar that fills up. It tells people that something is
happening and how long it may take.

## Usage

### When to use

- An upload, an import, or another task whose progress is known.
- How much of a limit is used, such as storage.

### When not to use

- When nobody knows how far it is. Use `spinner`.
- While a page loads. Use `skeleton`.
- For a value that people change. Use `slider`.

## States

| State | What people see | How to set it |
|---|---|---|
| Running | A bar that is partly filled | `value` from 0 to 100 |
| Done | A full bar | `value={100}`. Then show the result |
| Failed | The bar stops | Not built in. Show an `alert` in its place |

## Import

```tsx
import {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
```

## Variants and sizes

None.

## Tokens used

`--primary`, `--muted`, `--muted-foreground`, `--text-sm`.

## Rules

- **PR1** **Must:** Name the task with `ProgressLabel`, or with `aria-label` on `Progress` if the name is written elsewhere.
- **PR2** **Must:** Never let the bar go back. For the steps of a form, count the finished steps, so that the bar is not full before the last one is done. There it may go back with the person.
- **PR3** **Must:** When the task is done, replace the bar with the result.
- **PR4** **Advice:** Show the number with `ProgressValue` when a task takes longer than a few seconds.

## Accessibility

- The value is available to screen readers. Changes are not read out, so say in a `role="status"` text when the task is done.

## Correct example

```tsx
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export default function Example() {
  return (
    <Progress value={60} className="max-w-sm">
      <ProgressLabel>Uploading 12 files</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
```

## Incorrect example

A bar that does not say what it measures:

```tsx
<Progress value={60} />
```

Add `ProgressLabel`, or an `aria-label`.
