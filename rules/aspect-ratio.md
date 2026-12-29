---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# aspect-ratio

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Keeps an image, video, or map at a fixed shape, such as 16 to 9. The page does not jump while the
content loads, because the space is already there.

## Usage

### When to use

- Images in a grid that must all have the same shape.
- An embedded video or map.

### When not to use

- For an avatar. Use `avatar`.
- For text. Its height must be free to grow.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A box as wide as its parent, with the height worked out from `ratio` | `ratio={16 / 9}` |
| Loading | A quiet surface in the final shape | Not built in. Set `className="bg-muted"` |

## Import

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"
```

## Variants and sizes

None.

## Tokens used

None of its own.

## Rules

- **AR1** **Proposed must:** Set `ratio` as width divided by height, such as `16 / 9`.
- **AR2** **Proposed must:** Give the image `className="size-full object-cover"`, so that it fills the box and keeps its shape.
- **AR3** **Proposed must:** Set the width on the element around it, not a height.

## Accessibility

- It has no meaning of its own. The image inside needs an `alt` text, or `alt=""` if it is decoration.

## Correct example

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function Example() {
  return (
    <div className="w-72">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg bg-muted">
        <img src="/map.png" alt="Map of the delivery area" className="size-full object-cover" />
      </AspectRatio>
    </div>
  )
}
```

## Incorrect example

A fixed height and an image that gets stretched:

```tsx
<AspectRatio ratio={16 / 9} className="h-40">
  <img src="/map.png" />
</AspectRatio>
```

Leave out the height, and give the image `size-full object-cover` and an `alt` text.
