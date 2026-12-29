---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# direction

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Tells the components whether the page reads from left to right or from right to left. Menus,
sliders, and arrow keys then work the right way around.

## Usage

### When to use

- Once, around a product that is offered in Arabic, Hebrew, Persian, or Urdu.

### When not to use

- In a product that has only languages read from left to right. Leave it out.
- To move things to the right side. Use layout classes.

## States

| State | What people see | How to set it |
|---|---|---|
| Left to right | The normal look | `direction="ltr"`, the default |
| Right to left | Menus open to the left, and sliders fill from the right | `direction="rtl"` |

## Import

```tsx
import { DirectionProvider, useDirection } from "@/components/ui/direction"
```

## Variants and sizes

None.

## Tokens used

None of its own.

## Rules

- **DI1** **Proposed must:** Set `dir` on the `html` element to the same value. `DirectionProvider` changes behavior, not the layout.
- **DI2** **Proposed must:** Put one `DirectionProvider` around the whole app.
- **DI3** **Proposed must:** In your own layout, use classes that follow the direction, such as `ms-4` and `text-start`, not `ml-4` and `text-left`.
- **DI4** **Advice:** Turn arrows that mean "next" and "back" with `rtl:rotate-180`.

## Accessibility

- The direction also changes which arrow key moves forward. This is built in.

## Correct example

```tsx
import { DirectionProvider } from "@/components/ui/direction"
import { Slider } from "@/components/ui/slider"

export default function Example() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <p id="volume">مستوى الصوت</p>
        <Slider defaultValue={[40]} aria-labelledby="volume" />
      </div>
    </DirectionProvider>
  )
}
```

## Incorrect example

The direction set in only one of the two places:

```tsx
<DirectionProvider direction="rtl">
  <main>...</main>
</DirectionProvider>
```

Also set `dir="rtl"` on the `html` element.
