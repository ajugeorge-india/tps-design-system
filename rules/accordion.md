---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# accordion

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows a stack of headings that each open and close a section of text. People can scan the headings
and open only what they need.

By default, opening one section closes the others. Set `multiple` when people may want to compare
sections.

## Usage

### When to use

- Questions and answers.
- Details that only some people need, such as delivery terms.
- Long settings that fall into clear parts.

### When not to use

- For content that most people need. Show it on the page.
- For one single section. Use `collapsible`.
- To switch between views of the same thing. Use `tabs`.
- For the steps of a task. People must see where they are.

## States

| State | What people see | How to set it |
|---|---|---|
| Closed | The heading with an arrow pointing down | The starting state |
| Open | The text below the heading, with the arrow pointing up | `defaultValue={["delivery"]}` on `Accordion`, with the `value` of the item |
| Focused | A ring around the heading | Built in |
| Disabled | A half-transparent heading that does not open | `disabled` on `AccordionItem` |

## Import

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
```

## Variants and sizes

None.

## Tokens used

`--foreground`, `--muted-foreground`, `--ring`, `--radius-lg`, `--text-sm`, `--border-width`.

## Rules

- **AC1** **Proposed must:** Give every `AccordionItem` its own `value`. Pass `value` and `defaultValue` as a list, also for one item.
- **AC2** **Proposed must:** Write each heading so that it makes sense alone, such as "When will my order arrive?" and not "More".
- **AC3** **Proposed must:** Do not put anything that people need to finish a task in a closed section.
- **AC4** **Advice:** Open the first section only if most people need it.
- **AC5** **Advice:** Keep a section to a few short paragraphs. Longer text belongs on a page.

## Accessibility

- Tab moves between the headings, and Enter and Space open and close a section. This is built in.
- Each trigger is a heading of level 3. Put a level 2 heading above the accordion.

## Correct example

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function Example() {
  return (
    <section>
      <h2 className="font-heading text-xl font-semibold">Delivery</h2>
      <Accordion defaultValue={["arrival"]}>
        <AccordionItem value="arrival">
          <AccordionTrigger>When will my order arrive?</AccordionTrigger>
          <AccordionContent>Most orders arrive within three working days.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionTrigger>Can I return an item?</AccordionTrigger>
          <AccordionContent>Yes, within 30 days. Returns are free.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  )
}
```

## Incorrect example

Items without a value, and a heading that says nothing:

```tsx
<Accordion defaultValue="returns">
  <AccordionItem>
    <AccordionTrigger>More</AccordionTrigger>
  </AccordionItem>
</Accordion>
```

Give each item a `value`, pass a list to `defaultValue`, and name the content in the heading.
