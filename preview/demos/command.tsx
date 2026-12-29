import { CalendarIcon, SettingsIcon, UserIcon } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

function Actions() {
  return (
    <>
      <CommandInput placeholder="Search for an action" />
      <CommandList>
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandGroup heading="Go to">
          <CommandItem>
            <CalendarIcon />
            Calendar
          </CommandItem>
          <CommandItem disabled>
            <UserIcon />
            People
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Account">
          <CommandItem>
            <SettingsIcon />
            Settings
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </>
  )
}

export default function CommandDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex w-full flex-col items-start gap-4">
      {/* No item is chosen at first, because choosing one scrolls the page to it. */}
      <Command label="Actions" defaultValue="none" className="max-w-sm border">
        <Actions />
      </Command>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open in a dialog
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Actions" description="Search for an action">
        <Command>
          <Actions />
        </Command>
      </CommandDialog>
    </div>
  )
}
