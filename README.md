# TPS

Version 11 of a design system built on [shadcn/ui](https://ui.shadcn.com), Base UI version,
Nova style. It was made with the Design System Generator, so change it there and not here.

| Foundation | Value |
|---|---|
| Color | Brand `#0d55fd`, neutral `#b0b0b0`, destructive `#dc2626` |
| Typography | Inter for headings, Inter for text, Roboto Mono for code. Base size 14 px |
| Spacing | One step is 4 px |
| Radius | 4 px |
| Border | 1 px |
| Layout grid | 12 columns, 16 px apart |

## Look at it

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

## Use it in a product

The product must use React, Tailwind CSS 4, and shadcn/ui in its Base UI version. Commit its changes
first. This shows what would happen, and asks before it changes anything:

```bash
npm run install-into -- ../path/to/product
```

It needs an internet connection.

## Use it with AI coding tools

Claude Code, Codex, and GitHub Copilot read `AGENTS.md` by themselves. They find the components in
`rules/index.md` and check their own work with `npm run check`.

| Folder | Contents |
|---|---|
| `components/ui` | The 66 components |
| `layouts` | The app shell and page templates, and what each is for |
| `rules` | When and how to use each component |
| `tokens` | Colors, type, spacing, corners, borders, grid, and shadows |
| `screens` | Screens built with the design system |
| `preview` | The page that `npm run dev` shows |
| `registry` | The components in shadcn/ui's install format |

## Licence of the components

The components are based on shadcn/ui. See [LICENSES/shadcn-ui.md](LICENSES/shadcn-ui.md).
