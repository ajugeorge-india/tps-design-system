import { HomeIcon, InboxIcon, MoreHorizontalIcon, PlusIcon, SettingsIcon } from "lucide-react"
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
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const examples = [
  { variant: "sidebar", side: "left", collapsible: "offcanvas" },
  { variant: "floating", side: "right", collapsible: "icon" },
  { variant: "inset", side: "left", collapsible: "icon" },
  { variant: "sidebar", side: "left", collapsible: "none" },
] as const

function Navigation() {
  return (
    <>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <HomeIcon />
              <span>Example team</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarInput aria-label="Search" placeholder="Search" className="group-data-[collapsible=icon]:hidden" />
      </SidebarHeader>
      <SidebarSeparator className="mx-0" />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Work</SidebarGroupLabel>
          <SidebarGroupAction aria-label="Add a page">
            <PlusIcon />
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton variant="default" size="default" isActive tooltip="Inbox">
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>12</SidebarMenuBadge>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#sidebar" size="md" isActive>
                      Unread
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#sidebar" size="sm">
                      Sent
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton size="sm" tooltip="Home">
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
                <SidebarMenuAction aria-label="More for Home">
                  <MoreHorizontalIcon />
                </SidebarMenuAction>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton variant="outline" tooltip="Settings">
              <SettingsIcon />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  )
}

export default function SidebarDemo() {
  return (
    <div className="grid w-full gap-4 xl:grid-cols-2">
      {examples.map(({ variant, side, collapsible }) => (
        // A sidebar fills the height of the screen. The transform keeps this one inside its box.
        <div key={`${variant}-${collapsible}`} className="h-[480px] transform-[translateZ(0)] overflow-hidden rounded-lg border">
          <SidebarProvider className="h-full min-h-0">
            {side === "left" && (
              <Sidebar variant={variant} side={side} collapsible={collapsible} className="h-full">
                <Navigation />
              </Sidebar>
            )}
            <SidebarInset role="group" aria-label={`Page beside the ${variant} sidebar`} className="p-4 text-sm">
              {collapsible !== "none" && <SidebarTrigger aria-label="Open or close the sidebar" />}
              <p>
                {variant}, {side}, {collapsible}
              </p>
            </SidebarInset>
            {side === "right" && (
              <Sidebar variant={variant} side={side} collapsible={collapsible} className="h-full">
                <Navigation />
              </Sidebar>
            )}
          </SidebarProvider>
        </div>
      ))}
    </div>
  )
}
