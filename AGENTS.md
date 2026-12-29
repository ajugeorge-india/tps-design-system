# TPS

This repository holds a design system built on shadcn/ui (Base UI version, Nova style), with
React and Tailwind CSS 4. Build screens only from its components and tokens.

## Before you write a screen

1. Read `rules/index.md`. It lists every component.
2. Read `rules/<name>.md` for each component you will use. Do this before you use it.
3. Check `tokens/tokens.json` for a token before you use a color, size, or shadow you are not
   sure of.

## Rules that always apply

- Use a component from the index when one fits. Do not build your own version of it.
- Use color tokens, such as `bg-primary` and `text-muted-foreground`. Never use raw colors, such
  as `#fff`, `bg-blue-500`, or `text-white`.
- Pair each background with its own text color, such as `bg-card` with `text-card-foreground`.
- Use spacing steps, such as `p-4` and `gap-6`. Never use fixed spacing, such as `p-[13px]`.
- Set space between items with `gap` on the parent, not with margins on the items.
- Use the size classes `text-sm`, `rounded-lg`, `shadow-md`, and `border`. Never use fixed values
  for these.
- Use the `layout-grid` class for the columns of a page, also for a row of cards.
- When saving or loading fails, say so in `alert` or `FieldError`, never in the same gray text as good news.
- Use icons from `lucide-react`.
- Underline links in running text, and leave their color as it is.
- Use one `h1` on a page, and do not skip heading levels.
- For dark mode, put the class `dark` on the `html` element. Dialogs and select lists are drawn
  outside the page content, so a class further down does not reach them.
- Do not change files in `components/ui`, `hooks`, `tokens`, `registry`, or `rules`.

## Approved and draft advice

Each rules file starts with a status. The facts in it, such as imports and variants, are always
correct.

- **Approved:** follow every "Must" line.
- **Draft:** treat the advice as a suggestion, and tell the user that you used draft advice.

If shadcn/ui's own AI skill is installed and says something different, follow this repository.

## Where screens go

Put a screen in its own file in `screens/`, with a default export. See `screens/README.md`.

## Before you finish

Run both commands, and fix what they report:

```bash
npm run check
npm run build
```

`npm run check` finds raw colors and sizes, unknown tokens and components, and wrong variants. It
cannot check the "Must" lines, so read them again yourself. If a line needs an exception, put a
comment on the line above it: `design-check-ignore: the reason`.
