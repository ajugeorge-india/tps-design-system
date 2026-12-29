---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 910c93cea0413b6d
sourceHash: daa5b986c0a34ea5
---

# spinner

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows that something is loading when nobody knows how long it takes.

## Usage

### When to use

- A small part of the page that loads, such as a list in a panel.
- An attachment that is being uploaded.

### When not to use

- In a button. Follow the loading state in `button`.
- For a page or list whose layout is known. Use `skeleton`.
- When the progress is known. Use `progress`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A turning circle of 1rem | Nothing to do |
| Larger | A bigger circle | `className="size-6"` |

## Import

```tsx
import { Spinner } from "@/components/ui/spinner"
```

## Variants and sizes

None.

## Tokens used

None of its own.

## Rules

- **SP1** **Must:** Say what is loading, in a visible text beside it or in `aria-label`, such as "Loading orders".
- **SP2** **Must:** If the text beside it already says so, set `aria-hidden="true"` on the spinner.
- **SP3** **Must:** Show it in the place where the content will appear.
- **SP4** **Advice:** Wait about half a second before you show it. A flash is more disturbing than nothing.

## Accessibility

- It is read out as "Loading" by itself. Set another `aria-label` when that is not clear.

## Correct example

```tsx
import { Spinner } from "@/components/ui/spinner"

export default function Example() {
  return (
    <p role="status" className="flex items-center gap-2 text-muted-foreground">
      <Spinner aria-hidden="true" />
      Loading orders
    </p>
  )
}
```

## Incorrect example

A page with nothing but a circle:

```tsx
<div className="flex justify-center"><Spinner /></div>
```

Say what is loading, or use `skeleton` in the shape of the page.
