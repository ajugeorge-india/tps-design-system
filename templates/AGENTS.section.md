## Design system

This product uses the design system "{{name}}", version {{version}}. It is built on shadcn/ui (Base
UI version) and Tailwind CSS 4. Build screens from its components and tokens.
{{overview}}{{layouts}}
Before you write or change a screen:

1. Read `design-system/rules/index.md`. It lists every component.
2. Read the rules file of each component you will use. Do this before you use it.
3. Check `design-system/tokens.json` for a token before you use a color, size, or shadow you are
   not sure of.

Rules that always apply:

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
- When a button removes itself, or the thing that it is in, move the focus to something that stays,
  such as the heading above it.
- Use icons from `lucide-react`.
- Underline links in running text, and leave their color as it is.
- Use one `h1` on a page, and do not skip heading levels.
- For dark mode, put the class `dark` on the `html` element. Dialogs and select lists are drawn
  outside the page content, so a class further down does not reach them.
- Do not change files in `design-system/`.

Each rules file starts with a status. Follow every "Must" line of an approved file. Treat a draft as
a suggestion, and tell the user that you used draft advice. For a component that the index calls
"not matched", read its code instead. If shadcn/ui's own AI skill says something different, follow
the design system.

Before you finish, run this command and fix what it reports:

```bash
node design-system/check.mjs
```

It cannot check the "Must" lines, so read them again yourself. If a line needs an exception, put a
comment on the line above it: `design-check-ignore: the reason`.
