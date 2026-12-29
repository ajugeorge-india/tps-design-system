---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# tooltip

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows a short hint when someone points at a control or moves focus to it.

## Usage

### When to use

- The name of a button that shows only an icon.
- The shortcut of an action.

### When not to use

- For anything that people need. It does not open on touch screens.
- For text that explains a field. Use `FieldDescription`.
- For content with links or buttons. Use `popover`.
- On a disabled button. It does not open there, so write the reason on the page.

## States

| State | What people see | How to set it |
|---|---|---|
| Closed | Only the control | The starting state |
| Open | A small dark label beside the control | Pointing at it, or keyboard focus |

## Import

```tsx
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip"
```

## Variants and sizes

None.

## Tokens used

`--background`, `--foreground`, `--radius-sm`, `--radius-md`, `--text-xs`.

## Rules

- **TT1** **Proposed must:** Put one `TooltipProvider` around the whole app. Without it, each hint opens after a longer wait.
- **TT2** **Proposed must:** Give a button that shows only an icon an `aria-label` too. The tooltip does not name it for screen readers.
- **TT3** **Proposed must:** Use `<TooltipTrigger render={<Button />}>`. Do not put a `Button` inside the trigger.
- **TT4** **Proposed must:** Keep the text to a few words, without links or buttons.
- **TT5** **Advice:** Do not repeat a label that is already visible.

## Accessibility

- It opens on keyboard focus, and Escape closes it. Both are built in.

## Correct example

```tsx
import { DownloadIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Download" />}>
          <DownloadIcon />
        </TooltipTrigger>
        <TooltipContent>Download</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
```

## Incorrect example

A button in a button, whose only name is the hint:

```tsx
<Tooltip>
  <TooltipTrigger><Button size="icon"><DownloadIcon /></Button></TooltipTrigger>
  <TooltipContent>Download</TooltipContent>
</Tooltip>
```

Use `render` on the trigger, and set `aria-label` on the button.
