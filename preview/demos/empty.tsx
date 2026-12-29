import { InboxIcon, SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export default function EmptyDemo() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>No messages yet</EmptyTitle>
          <EmptyDescription>Messages from your customers appear here.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Write a message</Button>
        </EmptyContent>
      </Empty>
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="default">
            <SearchIcon />
          </EmptyMedia>
          <EmptyTitle>Nothing found</EmptyTitle>
          <EmptyDescription>
            Try other words, or <a href="#empty">see all items</a>.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}
