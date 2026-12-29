---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 77b1e5cb3fc7ec12
sourceHash: fd9a8566dc1ba46c
---

# avatar

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows a person's picture, or their initials when there is none. It helps people recognize who did
something.

Use `default` in lists and comments, `sm` in tight rows, and `lg` on a profile.

## Usage

### When to use

- Beside a name in a list, comment, or menu.
- A few people who share something, in `AvatarGroup`.

### When not to use

- As the only sign of who someone is. Show the name too, or make it available to screen readers.
- For a logo or product image. Use an image in `aspect-ratio`.

## States

| State | What people see | How to set it |
|---|---|---|
| With picture | The picture in a circle | `AvatarImage` |
| Loading or failed | The initials | Built in, when `AvatarFallback` is there |
| With status | A dot in the corner | `AvatarBadge` |

## Import

```tsx
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
} from "@/components/ui/avatar"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Avatar` | `size` | `default` (default), `sm`, `lg` |

## Tokens used

`--background`, `--primary`, `--primary-foreground`, `--muted`, `--muted-foreground`, `--border`, `--text-xs`, `--text-sm`, `--border-width`.

## Rules

- **AV1** **Must:** Always include `AvatarFallback` with one or two initials.
- **AV2** **Must:** If the name is written beside the avatar, set `alt=""` on `AvatarImage`. If not, set `alt` to the name.
- **AV3** **Must:** In `AvatarGroup`, show at most five people and put the rest in `AvatarGroupCount`, such as "+4".
- **AV5** **Must:** Leave the space between the people in `AvatarGroup` as it is, so that nobody covers initials.
- **AV4** **Must:** Give `AvatarBadge` `role="img"` and an `aria-label`, such as "Online". A dot alone says nothing.

## Accessibility

- An avatar cannot be pressed. To open a profile, put it inside a link or a `button` that has a name.

## Correct example

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function Example() {
  return (
    <div className="flex items-center gap-2">
      <Avatar>
        <AvatarImage src="/ana.jpg" alt="" />
        <AvatarFallback>AK</AvatarFallback>
      </Avatar>
      <span>Ana Kovač</span>
    </div>
  )
}
```

## Incorrect example

No initials, and no name for people who cannot see the picture:

```tsx
<Avatar>
  <AvatarImage src="/ana.jpg" />
</Avatar>
```

Add `AvatarFallback`, and write the name beside the avatar or in `alt`.
