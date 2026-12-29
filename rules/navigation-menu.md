---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# navigation-menu

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows the main links of a site in a row. A link can open a panel with more links below it.

## Usage

### When to use

- The header of a public site with a few groups of pages.

### When not to use

- For an app that people work in all day. Use `sidebar`.
- For actions. Use `dropdown-menu`.
- To switch between views on one page. Use `tabs`.

## States

| State | What people see | How to set it |
|---|---|---|
| Link | Text with a quiet surface on hover | `NavigationMenuLink` with `className={navigationMenuTriggerStyle()}` |
| Open group | A panel below the name | `NavigationMenuTrigger` and `NavigationMenuContent` |
| Current page | A quiet surface, and marked for screen readers | `active` on `NavigationMenuLink` |

## Import

```tsx
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuPositioner,
} from "@/components/ui/navigation-menu"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--popover`, `--popover-foreground`, `--muted`, `--border`, `--ring`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--text-sm`, `--shadow-sm`, `--shadow-md`, `--border-width`.

## Rules

- **NM1** **Proposed must:** Give each `NavigationMenuLink` a real `href`.
- **NM2** **Proposed must:** Put the links of a panel in a `ul` with a width, such as `className="w-56"`.
- **NM3** **Proposed must:** Set `active` on the link of the current page.
- **NM4** **Proposed must:** Give `NavigationMenu` an `aria-label`, such as "Main".
- **NM5** **Advice:** Keep it to about five names, and to about six links in a panel.
- **NM6** **Advice:** On phones, show the same links in a `sheet`. This component does not fold up by itself.

## Accessibility

- Enter opens a panel, and Tab moves through its links. Escape closes it. All of this is built in.

## Correct example

```tsx
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"

export default function Example() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-56">
              <li>
                <NavigationMenuLink href="/analytics">Analytics</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/payments">Payments</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/prices" active className={navigationMenuTriggerStyle()}>
            Prices
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
```

## Incorrect example

A link that cannot be opened in a new tab:

```tsx
<NavigationMenu>
  <NavigationMenuLink onClick={() => open("/prices")}>Prices</NavigationMenuLink>
</NavigationMenu>
```

Use `href`, and put the link in `NavigationMenuItem` inside `NavigationMenuList`.
