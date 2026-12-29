import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AccordionDemo() {
  return (
    <Accordion defaultValue={["delivery"]} className="max-w-md">
      <AccordionItem value="delivery">
        <AccordionTrigger>When will my order arrive?</AccordionTrigger>
        <AccordionContent>Most orders arrive within three working days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>Yes, within 30 days. Returns are free.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="gift" disabled>
        <AccordionTrigger>Can I add a gift note?</AccordionTrigger>
        <AccordionContent>Not yet.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
