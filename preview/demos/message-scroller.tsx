import { useState } from "react"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

export default function MessageScrollerDemo() {
  const [count, setCount] = useState(8)
  return (
    <div className="flex w-full max-w-md flex-col items-start gap-3">
      <MessageScrollerProvider autoScroll>
        <MessageScroller className="h-64 rounded-lg border">
          <MessageScrollerViewport aria-label="Conversation" className="p-4">
            <MessageScrollerContent>
              {Array.from({ length: count }, (_, index) => (
                <MessageScrollerItem key={index} messageId={`demo-${index}`}>
                  <Bubble variant={index % 2 ? "default" : "secondary"} align={index % 2 ? "end" : "start"}>
                    <BubbleContent>Message {index + 1}</BubbleContent>
                  </Bubble>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <Button variant="outline" size="sm" onClick={() => setCount(count + 1)}>
        Add a message
      </Button>
    </div>
  )
}
