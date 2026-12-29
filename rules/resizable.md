---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# resizable

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Splits a space into panels that people can make larger or smaller by dragging the line between them.

Use `orientation="horizontal"` for panels side by side, and `vertical` for panels above each other.

## Usage

### When to use

- A list beside the details of one item.
- An editor beside its preview.

### When not to use

- On a phone. Show one panel at a time.
- When one size is right for everyone. Use a fixed layout.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A thin line between the panels | Nothing to do |
| With a grip | A small bar on the line | `withHandle` on `ResizableHandle` |
| Focused | A ring on the line | Built in |

## Import

```tsx
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
```

## Variants and sizes

None.

## Tokens used

`--background`, `--border`, `--ring`, `--radius-lg`.

## Rules

- **RE1** **Proposed must:** Give the element around `ResizablePanelGroup` a height.
- **RE2** **Proposed must:** Write sizes as text with a percent sign, such as `defaultSize="30%"`. A plain number means pixels.
- **RE3** **Proposed must:** Set `minSize` on each panel, so that no content gets too narrow to use.
- **RE4** **Proposed must:** Give `ResizableHandle` an `aria-label`, such as "Resize the list".
- **RE5** **Advice:** Use `withHandle` when people may not notice that the line can be moved.
- **RE6** **Advice:** Remember the sizes for the next visit.

## Accessibility

- The arrow keys move the line when it has focus. This is built in.

## Correct example

```tsx
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export default function Example() {
  return (
    <div className="h-64 rounded-lg border">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="30%" minSize="20%">
          <p className="p-4">Orders</p>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize the list of orders" />
        <ResizablePanel minSize="40%">
          <p className="p-4">Details</p>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
```

## Incorrect example

A panel 30 pixels wide, in a group without a height:

```tsx
<ResizablePanelGroup>
  <ResizablePanel defaultSize={30}>Orders</ResizablePanel>
  <ResizableHandle />
</ResizablePanelGroup>
```

Write `"30%"`, set a height around the group, and name the handle.
