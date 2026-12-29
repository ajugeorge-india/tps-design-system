import { CircleAlertIcon, InfoIcon } from "lucide-react"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertDemo() {
  return (
    <div className="flex max-w-lg flex-col gap-4">
      <Alert variant="default">
        <InfoIcon />
        <AlertTitle>A new version is ready</AlertTitle>
        <AlertDescription>Reload the page to use it.</AlertDescription>
        <AlertAction>
          <Button variant="outline" size="xs">
            Reload
          </Button>
        </AlertAction>
      </Alert>
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Your card was declined</AlertTitle>
        <AlertDescription>Check the card number, or use another card.</AlertDescription>
      </Alert>
    </div>
  )
}
