import { Blockquote, Heading, InlineCode, List, Text } from "@/components/ui/typography"

const levels = [1, 2, 3, 4] as const

export default function TypographyDemo() {
  return (
    <div className="flex max-w-prose flex-col gap-4">
      {levels.map((level) => (
        <Heading key={level} level={level}>
          Heading, level {level}
        </Heading>
      ))}
      <Text variant="lead">A lead paragraph says what the page is about.</Text>
      <Text variant="body">
        Body text is for reading. It can hold <InlineCode>inline code</InlineCode>.
      </Text>
      <List>
        <li>First point</li>
        <li>Second point</li>
      </List>
      <Blockquote>Good type is easy to read.</Blockquote>
      <Text variant="small">Small text, for details.</Text>
      <Text variant="muted">Muted text, for notes.</Text>
    </div>
  )
}
