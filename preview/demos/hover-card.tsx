import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link" nativeButton={false} render={<a href="#hover-card" />} />}>
        Ana Kovač
      </HoverCardTrigger>
      <HoverCardContent className="flex gap-3">
        <Avatar>
          <AvatarFallback>AK</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">Ana Kovač</p>
          <p className="text-muted-foreground">Designer in Zagreb</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
