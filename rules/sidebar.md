---
status: approved
reviewer: the product owner
reviewedOn: 2026-12-29
adviceHash: 06a1603ae1b49738
sourceHash: 1e10b1a827e5c68d
---

# sidebar

## Status

Approved by the product owner on 2026-12-29.

## Summary

Shows the main navigation at the side of an app. It can fold away, and on phones it turns into a
panel by itself.

`variant` sets the look: `sidebar` touches the edge, `floating` stands apart with a shadow, and
`inset` puts the page on its own surface. `collapsible` sets how it folds: `offcanvas` hides it,
`icon` leaves only the icons, and `none` keeps it open.

## Usage

### When to use

- An app with several areas that people switch between all day.

### When not to use

- For a public site. Use `navigation-menu`.
- For the sections of one page. Use `tabs`.
- For fewer than about four pages. Links in the header are enough.

## States

| State | What people see | How to set it |
|---|---|---|
| Open | The full navigation | `defaultOpen` on `SidebarProvider` |
| Folded | Hidden, or only icons | `SidebarTrigger`, or Ctrl+B or ⌘B |
| On a phone | A panel over the page | Built in, below 768 pixels or the `md` breakpoint of this design system |
| Current page | A quiet surface behind the item | `isActive` on `SidebarMenuButton` |
| Loading | Quiet bars in place of the items | `SidebarMenuSkeleton` |

## Import

```tsx
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Sidebar` | `side` | `left` (default), `right` |
| `Sidebar` | `variant` | `sidebar` (default), `floating`, `inset` |
| `Sidebar` | `collapsible` | `offcanvas` (default), `icon`, `none` |
| `SidebarMenuButton` | `variant` | `default` (default), `outline` |
| `SidebarMenuButton` | `size` | `default` (default), `sm`, `lg` |
| `SidebarMenuSubButton` | `size` | `sm`, `md` (default) |

`SidebarTrigger` also takes `variant` and `size` from `Button`.
`SidebarSeparator` also takes `orientation` from `Separator`.

## Tokens used

`--background`, `--sidebar`, `--sidebar-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, `--sidebar-ring`, `--radius-md`, `--radius-lg`, `--radius-xl`, `--text-xs`, `--text-sm`, `--spacing`, `--shadow-sm`, `--border-width`.

## Rules

- **SB1** **Must:** Put one `SidebarProvider` around the whole page, with `Sidebar` first and `SidebarInset` after it.
- **SB2** **Must:** `SidebarInset` is the `main` element of the page. Do not put another `main` in it.
- **SB3** **Must:** Put `SidebarTrigger` in the header of the page, so that people can open the sidebar again.
- **SB4** **Must:** For links, use `render={<a href="/orders" />}` on `SidebarMenuButton`, and set `isActive` on the current one. Also set `aria-current="page"` on that link. If the page is below an item and has no link of its own, set only `isActive` on the item.
- **SB5** **Must:** With `collapsible="icon"`, set `tooltip` on every `SidebarMenuButton`, and put the label in a `span`.
- **SB6** **Must:** Put items in this order: `SidebarContent`, `SidebarGroup`, `SidebarGroupContent`, `SidebarMenu`, `SidebarMenuItem`.
- **SB7** **Advice:** Put the name of the product or team in `SidebarHeader`, and the account in `SidebarFooter`.
- **SB8** **Advice:** Use `SidebarMenuBadge` for counts, and `SidebarMenuSub` for one level of pages below an item.

## Accessibility

- Name the navigation: put a `nav` element with an `aria-label` around the menu.
- `SidebarTrigger` has a name for screen readers. This is built in.

## Correct example

```tsx
import { HouseIcon, InboxIcon } from "lucide-react"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

const pages = [
  { title: "Dashboard", href: "/", icon: HouseIcon },
  { title: "Orders", href: "/orders", icon: InboxIcon },
]

export default function Example() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Shop</SidebarGroupLabel>
            <SidebarGroupContent>
              <nav aria-label="Main">
                <SidebarMenu>
                  {pages.map(({ title, href, icon: Icon }, index) => (
                    <SidebarMenuItem key={href}>
                      <SidebarMenuButton
                        isActive={index === 0}
                        tooltip={title}
                        render={<a href={href} aria-current={index === 0 ? "page" : undefined} />}
                      >
                        <Icon />
                        <span>{title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </nav>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center gap-2 p-4">
          <SidebarTrigger />
          <h1 className="font-medium">Dashboard</h1>
        </header>
      </SidebarInset>
    </SidebarProvider>
  )
}
```

## Incorrect example

No provider, no way to open it again, and a second main element:

```tsx
<div>
  <Sidebar>...</Sidebar>
  <SidebarInset><main>...</main></SidebarInset>
</div>
```

Put both in a `SidebarProvider`, add `SidebarTrigger`, and leave out the inner `main`.
