import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble"

const variants = ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] as const
const places = [
  { side: "top", align: "start" },
  { side: "bottom", align: "end" },
] as const

export default function BubbleDemo() {
  return (
    <div className="flex max-w-md flex-col gap-8">
      <BubbleGroup>
        {variants.map((variant, index) => (
          <Bubble key={variant} variant={variant} align={index % 2 ? "end" : "start"}>
            <BubbleContent>Bubble, {variant}</BubbleContent>
          </Bubble>
        ))}
      </BubbleGroup>
      <BubbleGroup className="gap-10">
        {places.map(({ side, align }) => (
          <Bubble key={side} variant="secondary">
            <BubbleContent>Reactions at the {side}.</BubbleContent>
            <BubbleReactions side={side} align={align}>
              <span role="img" aria-label="Thumbs up">
                👍
              </span>
            </BubbleReactions>
          </Bubble>
        ))}
      </BubbleGroup>
    </div>
  )
}
