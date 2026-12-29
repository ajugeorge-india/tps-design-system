---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# slider

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Picks a number or a range by dragging. It suits values where the rough position matters more than
the exact number.

With two values, it picks a range, such as a lowest and a highest price.

## Usage

### When to use

- Volume, brightness, or a price range.

### When not to use

- For an exact number. Use `input`.
- For two to five steps. Use `toggle-group` or `radio-group`.
- To show progress. Use `progress`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A line that is filled up to the round handle | `defaultValue={[40]}` |
| Range | Two handles with the line between them filled | `defaultValue={[20, 70]}` |
| Focused | A ring around the handle | Built in |
| Disabled | Half transparent | `disabled` |

## Import

```tsx
import { Slider } from "@/components/ui/slider"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Slider` | `orientation` | `horizontal`, `vertical` |

## Tokens used

`--primary`, `--muted`, `--ring`, `--border-width`.

## Rules

- **SL1** **Proposed must:** Pass `value` and `defaultValue` as a list, also for one number. A plain number draws two handles.
- **SL2** **Proposed must:** Name it with `aria-labelledby`, pointing to the `id` of a visible text.
- **SL3** **Proposed must:** Show the current value as text beside the label. The line has no numbers.
- **SL4** **Proposed must:** Set `min`, `max`, and `step` to values that make sense for the thing.
- **SL5** **Advice:** Save on `onValueCommitted`, which is called when the person lets go. Use `onValueChange` to show the value while dragging.
- **SL6** **Advice:** For `vertical`, give the element around it a height.

## Accessibility

- The arrow keys change the value by one step, and Home and End go to the limits. All of this is built in.

## Correct example

```tsx
import { useState } from "react"
import { Slider } from "@/components/ui/slider"

export default function Example() {
  const [price, setPrice] = useState<readonly number[]>([20, 70])
  return (
    <div className="flex max-w-xs flex-col gap-3">
      <div className="flex justify-between text-sm">
        <span id="price-range">Price</span>
        <span>
          €{price[0]} to €{price[1]}
        </span>
      </div>
      <Slider
        value={price}
        onValueChange={(value) => setPrice(value as readonly number[])}
        max={200}
        step={5}
        aria-labelledby="price-range"
      />
    </div>
  )
}
```

## Incorrect example

A plain number, and no name:

```tsx
<Slider defaultValue={40} />
```

Write `defaultValue={[40]}`, and add a visible label with `aria-labelledby`.
