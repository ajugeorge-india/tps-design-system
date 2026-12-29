---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# carousel

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows a row of items a few at a time, which people move through by swiping or with arrows.

Use `horizontal` in most places. `vertical` needs a fixed height on `CarouselContent`.

## Usage

### When to use

- A set of pictures of one product.
- Extra suggestions that nobody needs to see in full.

### When not to use

- For anything important. Most people see only the first items.
- For a few items that fit on the page. Use a grid.
- To switch between views. Use `tabs`.

## States

| State | What people see | How to set it |
|---|---|---|
| At the start or end | The arrow on that side is disabled | Built in |
| Moving | The items slide | Built in |
| Partly visible item | The next item looks out at the edge | `className="basis-4/5"` on `CarouselItem` |

## Import

```tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
} from "@/components/ui/carousel"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Carousel` | `orientation` | `horizontal` (default), `vertical` |

`CarouselPrevious` also takes `variant` and `size` from `Button`.
`CarouselNext` also takes `variant` and `size` from `Button`.

## Tokens used

None of its own.

## Rules

- **CR1** **Proposed must:** Give `Carousel` an `aria-label` that names the content, such as "Product photos".
- **CR2** **Proposed must:** Leave space for the arrows. They sit 3rem outside the carousel on both sides.
- **CR3** **Proposed must:** Set how many items are visible with `basis-*` on `CarouselItem`, such as `basis-1/2`.
- **CR4** **Proposed must:** Do not let it move by itself.
- **CR5** **Advice:** Let the next item look out at the edge, so that people see there is more.

## Accessibility

- The arrow keys move the carousel when focus is inside it. The arrows have names. Both are built in.

## Correct example

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export default function Example() {
  return (
    <div className="px-12">
      <Carousel aria-label="Product photos" className="w-full max-w-xs">
        <CarouselContent>
          {["Front", "Side", "Back"].map((view) => (
            <CarouselItem key={view} className="basis-4/5">
              <div className="flex h-32 items-center justify-center rounded-lg bg-muted">{view}</div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
```

## Incorrect example

No name, and arrows that are cut off at the edge of the screen:

```tsx
<Carousel className="w-full">
  <CarouselContent>...</CarouselContent>
  <CarouselPrevious />
</Carousel>
```

Add an `aria-label`, both arrows, and space at the sides.
