# TPS

This repository holds a design system built on shadcn/ui (Base UI version, Nova style), with
React and Tailwind CSS 4. Build screens only from its components and tokens.

## Start with a layout

This product has its own app shell and page templates, made by its designers.

1. Read `layouts/index.md`. It says what each layout is for.
2. For a new page, pick the template whose purpose fits, and read its file in `layouts/`.
3. Put the page inside the app shell. Do not build the navigation, the top bar, or the frame of a
   page yourself. All pages share one copy of the app shell, which belongs to the product:
   - Look for that copy first, and use it if it is there.
   - If there is none, copy the app shell into its own file in `screens/`. Keep its structure,
     look, and navigation. Replace the example names, numbers, and open pages with real ones, let
     the navigation link to the pages that exist, and mark the page that is open.
   - Add a navigation item for a new page if none fits.
4. Fill the places of the template with the real content. The example data in a layout is not real.
   Replace all of it, and add the behavior, such as searching and changing pages.
5. If no template fits, say so, use the app shell alone, and build the inside from components.
6. If you do not know a real value, such as the name of the person who is signed in, leave a clear
   placeholder, and list it in your answer.

Do not change files in `layouts`. If a page needs another structure than its template, copy the
parts that you need into its own file in `screens/`.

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
- When a button removes itself, or the thing that it is in, move the focus to something that stays,
  such as the heading above it.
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
