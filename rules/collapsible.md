---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# collapsible

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows and hides one section. It keeps a page short when a part of it is not needed by everyone.

## Usage

### When to use

- Extra options below a form, such as "More settings".
- The rest of a long list.

### When not to use

- For several sections in a row. Use `accordion`.
- For content that floats over the page. Use `popover`.
- To hide something that people need. Show it.

## States

| State | What people see | How to set it |
|---|---|---|
| Closed | Only the trigger | The starting state |
| Open | The content below the trigger | `defaultOpen`, or `open` with `onOpenChange` |
| Disabled | The trigger does nothing | `disabled` |

## Import

```tsx
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"
```

## Variants and sizes

None.

## Tokens used

None of its own.

## Rules

- **CO1** **Proposed must:** Use a `button` as the trigger, with `render={<Button variant="ghost" />}`.
- **CO2** **Proposed must:** Say in the trigger what is hidden, such as "Show 3 more people".
- **CO3** **Proposed must:** Show with an icon or a changed label whether it is open.
- **CO4** **Advice:** Place the trigger directly above the content, so that it does not move when it opens.

## Accessibility

- Enter and Space open and close it. Screen readers hear whether it is open. Both are built in.

## Correct example

```tsx
import { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger render={<Button variant="ghost" />}>
        {open ? "Hide" : "Show"} delivery details
        <ChevronDownIcon data-icon="inline-end" className={open ? "rotate-180" : undefined} />
      </CollapsibleTrigger>
      <CollapsibleContent className="p-3">The parcel weighs 2 kg and needs a signature.</CollapsibleContent>
    </Collapsible>
  )
}
```

## Incorrect example

A trigger that says nothing about the content:

```tsx
<Collapsible>
  <CollapsibleTrigger>More</CollapsibleTrigger>
  <CollapsibleContent>...</CollapsibleContent>
</Collapsible>
```

Use a `Button`, and name what is hidden.
