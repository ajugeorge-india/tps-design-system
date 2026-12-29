---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: d4ef3a8aafe59273
sourceHash: d35457d7ce34d0ee
---

# card

## Status

Approved by the product owner on 2026-12-29.

## Summary

Groups content and actions that belong to one thing. Its edge, surface, and small shadow set it
apart from the page, so people see at once what goes together.

One card stands for one thing: one project, one person, one figure, or one group of settings. If
its content does not share one subject, split it up.

A card has up to three parts: `CardHeader` with a title, one line of description, and an optional
icon; `CardContent` with text, figures, or an image; and `CardFooter` for actions or small
details. Use `default` size on most pages, and `sm` where many cards sit close together.

A card can open something when pressed, such as a project in a grid. It must then look and work
like a link, by mouse and by keyboard. See the Clickable state.

## Usage

### When to use

- Things in a grid or feed, such as projects, products, or articles.
- A figure or chart on an overview page.
- A person, such as a profile or a member of a team.
- A group of related settings that is saved together.

### When not to use

- When things do not need to be set apart. Use a simple list, with `separator` or space.
- For very long content. Put it on the page, or give it a page of its own.
- For every piece of content. If everything is a card, nothing stands out.
- More than one level deep. A card may hold a card, but that inner card may not hold another.
- To make something look clickable that is not. A larger shadow or a hover effect needs a real
  link behind it.
- For content that should appear over the page. Use `dialog`.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | A surface with a thin edge and a small shadow | Nothing to do |
| Clickable | A pointer over the whole card, a quiet background on hover, and a ring around the card for keyboard focus | Not built in. Use the classes in C8 |
| Loading | The card keeps its size, with a short text such as "Loading members" in place of the content | Not built in. Put the text in `CardContent` |
| Empty | One sentence that says nothing is here yet, and a button that adds the first item | Not built in. Put both in `CardContent` |
| Selected | No change | Not available. Use a control that can be selected, not a card |

## Import

```tsx
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Card` | `size` | `default` (default), `sm` |

## Tokens used

`--foreground`, `--card`, `--card-foreground`, `--muted`, `--muted-foreground`, `--radius-xl`, `--font-heading`, `--text-sm`, `--text-base`, `--shadow-xs`, `--border-width`.

## Rules

- **C1** **Must:** Put content in `CardHeader`, `CardContent`, and `CardFooter`, as direct children of `Card`. They set the spacing, so do not add padding to `Card`.
- **C2** **Must:** Do not put a `form` between `Card` and its parts, because that removes the space between them. For a form with its button in `CardFooter`, either put the `form` inside `CardContent`, give it an `id`, and set `form` on the button to that `id`, or put the `form` around the whole `Card`.
- **C3** **Must:** Put a heading element inside `CardTitle` when the card is a section of the page, such as `<CardTitle><h2>Profile</h2></CardTitle>`. `CardTitle` alone is not a heading. If the card holds one group of fields, this heading also names the group. See F5 in `field`.
- **C4** **Must:** Do not put cards more than one level deep: a card inside a card must not hold another card. Use `separator` or space first.
- **C5** **Must:** Put the actions for the card in `CardFooter`. Use `CardAction` only for one small action in the header.
- **C6** **Must:** When a card can be empty or slow to load, show the empty or loading state. Do not leave the content blank.
- **C7** **Must:** Do not add a larger shadow, a pointer, or a hover effect to a card that does nothing when pressed.
- **C8** **Must:** To make a whole card clickable, put one link in `CardTitle` with `className="outline-none after:absolute after:inset-0"`, and give `Card` `className="relative transition-colors hover:bg-muted/50 has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/50"`. Do not put `onClick` on `Card`.
- **C9** **Must:** Any other button or link inside a clickable card needs `className="relative"`, so that it can still be pressed. Use one at most.
- **C10** **Advice:** Use the same `size` for all cards that sit together.
- **C11** **Advice:** Keep `CardDescription` to one sentence.

## Accessibility

- `Card` has no role of its own, so the heading is what helps people find it.
- In a clickable card, the link in the title is what keyboards and screen readers use. Its text must
  say where it goes, so use the name of the thing and not "Read more".
- An icon beside the title is decoration. Add `aria-hidden="true"` to it.

## Correct example

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Example() {
  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>
          <h2>Profile</h2>
        </CardTitle>
        <CardDescription>Shown to people in your team.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="profile-form">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="profile-name">Name</FieldLabel>
              <Input id="profile-name" autoComplete="name" />
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Button type="submit" form="profile-form">
          Save changes
        </Button>
      </CardFooter>
    </Card>
  )
}

// A clickable card, with one more button inside it.
export function ClickableCard() {
  return (
    <Card className="relative transition-colors hover:bg-muted/50 has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/50">
      <CardHeader>
        <CardTitle>
          <h2>
            <a href="/projects/northwind" className="outline-none after:absolute after:inset-0">
              Northwind
            </a>
          </h2>
        </CardTitle>
        <CardDescription>12 files, updated today.</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" className="relative">
            Pin project
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  )
}
```

## Incorrect example

Padding on the card, a form around its parts, and a title that is not a heading:

```tsx
<Card className="p-6">
  <form>
    <CardTitle>Profile</CardTitle>
    <Input />
    <Button>Save</Button>
  </form>
</Card>
```

Use the card parts for spacing, move the form into `CardContent`, and put an `h2` in the title.
