import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message"

export default function MessageDemo() {
  return (
    <MessageGroup className="w-full max-w-md">
      <Message align="start">
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AK</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Ana Kovač</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>Is the report ready?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble align="end">
            <BubbleContent>Yes. I sent it this morning.</BubbleContent>
          </Bubble>
          <MessageFooter>Read</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}
