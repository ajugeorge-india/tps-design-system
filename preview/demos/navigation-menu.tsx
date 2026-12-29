import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

const groups = [
  { title: "Products", links: ["Analytics", "Payments", "Messages"] },
  { title: "Help", links: ["Guides", "Contact us"] },
]

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu aria-label="Example site">
      <NavigationMenuList>
        {groups.map(({ title, links }) => (
          <NavigationMenuItem key={title}>
            <NavigationMenuTrigger>{title}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="w-56">
                {links.map((link) => (
                  <li key={link}>
                    <NavigationMenuLink href="#navigation-menu">{link}</NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuLink href="#navigation-menu" className={navigationMenuTriggerStyle()}>
            Prices
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
