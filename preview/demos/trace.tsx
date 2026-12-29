import { CheckIcon, CircleAlertIcon, ClockIcon, SearchIcon } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

const steps = [
  { status: "running", icon: <Spinner />, title: "Reading the files" },
  { status: "error", icon: <CircleAlertIcon />, title: "The tests failed" },
  { status: "pending", icon: <ClockIcon />, title: "Write the summary" },
] as const

export default function TraceDemo() {
  return (
    <Trace className="max-w-md">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <SearchIcon />
            </TraceIcon>
            <TraceTitle>Searched the documents</TraceTitle>
            <TraceDescription>3 results</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>The answer is in the second document.</TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine>
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Finished the plan</TraceTitle>
      </TraceLine>
      {steps.map(({ status, icon, title }) => (
        <TraceLine key={status} status={status}>
          <TraceIcon>{icon}</TraceIcon>
          <TraceTitle>{title}</TraceTitle>
        </TraceLine>
      ))}
    </Trace>
  )
}
