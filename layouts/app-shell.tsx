import type { ReactNode } from "react"
import {
  AlarmClockIcon,
  BellIcon,
  BotMessageSquareIcon,
  ChevronDownIcon,
  CircleHelpIcon,
  HouseIcon,
  LayoutGridIcon,
  MoonIcon,
  PackagePlusIcon,
  SearchIcon,
  SettingsIcon,
  SparklesIcon,
  SquareChartGanttIcon,
  SquarePercentIcon,
  StarIcon,
  StoreIcon,
  TagIcon,
  UserPlusIcon,
  WrenchIcon,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface AppShellLayoutProps {
  /** The page. */
  children?: ReactNode
  /** The logo, at the top of the navigation. */
  logo?: ReactNode
  /** The pages that are open. */
  tabs?: ReactNode
}

/** The frame around every page after sign-in: navigation, search, open pages, and account. */
export function AppShellLayout({ children, logo, tabs }: AppShellLayoutProps) {
  return (
    <SidebarProvider
      defaultOpen={false}
      className="h-svh [--sidebar-accent-foreground:var(--primary-foreground)] [--sidebar-accent:var(--brand-10)] [--sidebar-foreground:var(--primary-foreground)] [--sidebar-ring:var(--primary-foreground)] [--sidebar:var(--primary)]"
    >
      <Sidebar variant="floating" collapsible="icon">
        <SidebarContent>
          {logo}
          <SidebarGroup>
            <SidebarMenu className="gap-3">
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Favorites">
                  <StarIcon />
                  <span>Favorites</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Home">
                  <HouseIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Sales">
                  <TagIcon />
                  <span>Sales</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Customers" isActive>
                  <PackagePlusIcon />
                  <span>Customers</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Service">
                  <WrenchIcon />
                  <span>Service</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Accounting">
                  <SquarePercentIcon />
                  <span>Accounting</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Reports">
                  <SquareChartGanttIcon />
                  <span>Reports</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="All apps">
                  <LayoutGridIcon />
                  <span>All apps</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu className="gap-3">
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Assistant">
                <SparklesIcon />
                <span>Assistant</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="AI chat">
                <BotMessageSquareIcon />
                <span>AI chat</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Help">
                <CircleHelpIcon />
                <span>Help</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="min-h-0 min-w-0 md:p-2 md:pl-0">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border">
          <header className="flex items-center gap-2 border-b bg-muted px-2 py-1.5">
            <SidebarTrigger className="md:hidden" aria-label="Open the navigation" />
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                <StoreIcon data-icon="inline-start" />
                <span className="max-sm:hidden">Store</span>
                9855
                <ChevronDownIcon data-icon="inline-end" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuItem>Store 9855</DropdownMenuItem>
                  <DropdownMenuItem>Store 9860</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="mx-auto flex min-w-0 max-w-2xl flex-1 items-center gap-2">
              <ButtonGroup className="min-w-0 flex-1" aria-label="Search">
                <Select
                  items={[{"value":"customer","label":"Customer"},{"value":"unit","label":"Unit"}]}
                  defaultValue="customer"
                >
                  <SelectTrigger
                    aria-label="Search in"
                    className="w-40 bg-background max-md:hidden"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="customer">Customer</SelectItem>
                      <SelectItem value="unit">Unit</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <InputGroup className="bg-background">
                  <InputGroupInput
                    type="search"
                    placeholder="Search"
                    aria-label="Search for a customer"
                  />
                  <InputGroupAddon align="inline-end">
                    <SearchIcon />
                  </InputGroupAddon>
                </InputGroup>
              </ButtonGroup>
              <Button size="icon" aria-label="Add a customer">
                <UserPlusIcon />
              </Button>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Dark mode"
                className="max-lg:hidden"
              >
                <MoonIcon />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Reminders"
                className="max-lg:hidden"
              >
                <AlarmClockIcon />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="Notifications">
                <BellIcon />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" />}>
                  <Avatar size="sm">
                    <AvatarFallback aria-hidden="true">AL</AvatarFallback>
                  </Avatar>
                  <span className="max-lg:sr-only">Alexander Leslie</span>
                  <ChevronDownIcon data-icon="inline-end" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuGroup>
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Sign out</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <div className="flex items-center gap-2 border-b bg-muted px-2 max-md:hidden">
            {tabs ?? (
              <Tabs defaultValue="customers">
                <TabsList variant="line" aria-label="Open pages">
                  <TabsTrigger value="sales">Sales: Major Units</TabsTrigger>
                  <TabsTrigger value="order">6428 Josleny</TabsTrigger>
                  <TabsTrigger value="customers">Customers</TabsTrigger>
                </TabsList>
              </Tabs>
            )}
            <span className="ml-auto text-sm text-muted-foreground">3 of 10 open</span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col">
            {children}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
