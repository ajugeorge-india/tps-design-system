# App shell

App shell. In the words of the designers, it is for:

> The frame around every page after sign-in: navigation, search, open pages, and account.

## Places to fill

| Place | What goes there |
|---|---|
| `children` | The page. |
| `logo` | The logo, at the top of the navigation. |
| `tabs` | The pages that are open. |

A place that you leave out shows its example, which is not real content.

## How to use it

Copy this file once into the product's own code, and replace its example content there. All pages
use that copy.

```tsx
<AppShellLayout>{/* the page */}</AppShellLayout>
```

## Components in it

Read their rules before you fill a place: [avatar](../rules/avatar.md), [button](../rules/button.md), [button-group](../rules/button-group.md), [dropdown-menu](../rules/dropdown-menu.md), [input-group](../rules/input-group.md), [select](../rules/select.md), [sidebar](../rules/sidebar.md), [tabs](../rules/tabs.md).

## Different from the design

- Open pages cannot be closed one by one, because the tabs component has no close button.
- The logo is an empty place, to be filled once.
- The navigation uses the brand color of this design system, which is lighter than in Figma.
