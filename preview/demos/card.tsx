import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function CardDemo() {
  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      {(["default", "sm"] as const).map((size) => (
        <Card key={size} size={size}>
          <CardHeader>
            <CardTitle>Card, size {size}</CardTitle>
            <CardDescription>One short line about the content.</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm">
                Edit
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>The content of the card.</CardContent>
          <CardFooter>
            <Button variant="outline">Open</Button>
          </CardFooter>
        </Card>
      ))}
      <Card className="relative transition-colors hover:bg-muted/50 has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/50">
        <CardHeader>
          <CardTitle>
            <a href="#card" className="outline-none after:absolute after:inset-0">
              Clickable card
            </a>
          </CardTitle>
          <CardDescription>The whole card opens the link in its title.</CardDescription>
          <CardAction>
            <Button variant="outline" size="sm" className="relative">
              Pin
            </Button>
          </CardAction>
        </CardHeader>
      </Card>
    </div>
  )
}
