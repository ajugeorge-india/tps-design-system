import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"

const code = `const total = items.length
if (total === 0) {
  showEmptyState()
}
`

export default function CodeBlockDemo() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <CodeBlock variant="default" size="default">
        <CodeBlockHeader>
          <CodeBlockTitle>list.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>{code}</CodeBlockContent>
        <CodeBlockFooter>4 lines</CodeBlockFooter>
      </CodeBlock>
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>Changes</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>
          <CodeBlockLine className="pl-6" variant="default">const name = user.name</CodeBlockLine>
          <CodeBlockLine className="pl-6" variant="removed">const age = user.age</CodeBlockLine>
          <CodeBlockLine className="pl-6" variant="added">const age = user.age ?? 0</CodeBlockLine>
          <CodeBlockLine className="pl-6" variant="highlighted">return {"{ name, age }"}</CodeBlockLine>
        </CodeBlockContent>
      </CodeBlock>
      <CodeBlock variant="destructive">
        <CodeBlockHeader>
          <CodeBlockTitle>Build failed</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent wrap>{`Error: Cannot find module "./list"`}</CodeBlockContent>
      </CodeBlock>
      <CodeBlock>
        <CodeBlockContent>npm install</CodeBlockContent>
        <CodeBlockActions>
          <CodeBlockCopyButton value="npm install" />
        </CodeBlockActions>
      </CodeBlock>
    </div>
  )
}
