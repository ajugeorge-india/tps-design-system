---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# code-block

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows code or commands with an optional title and a copy button. Spaces and line ends stay as they
are.

Use `default` size on pages, and `sm` in messages and side panels. Use `destructive` for the output
of something that failed.

## Usage

### When to use

- Code or a command that people read or copy.
- An error message from a program.
- The changes between two versions of a file.

### When not to use

- For a word of code in a sentence. Use `InlineCode` from `typography`.
- To edit code. This only shows it.

## States

| State | What people see | How to set it |
|---|---|---|
| Default | Code in the code font on a surface with an edge | Nothing to do |
| With line numbers | Numbers before each line | `lineNumbers` on `CodeBlockContent`, with the code as one text |
| Long lines | The block scrolls sideways | Built in. Set `wrap` to break the lines |
| Copied | The copy button shows a check for two seconds | Built in |
| Added, removed, or highlighted line | A quiet surface behind the line, with a plus or minus sign | `variant` on `CodeBlockLine` |

## Import

```tsx
import {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockFooter,
} from "@/components/ui/code-block"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `CodeBlock` | `variant` | `default` (default), `destructive` |
| `CodeBlock` | `size` | `default` (default), `sm` |
| `CodeBlockLine` | `variant` | `default` (default), `added`, `removed`, `highlighted` |

`CodeBlockCopyButton` also takes `variant` and `size` from `Button`.

## Tokens used

`--background`, `--foreground`, `--muted`, `--muted-foreground`, `--destructive`, `--input`, `--ring`, `--radius-lg`, `--font-sans`, `--font-mono`, `--text-xs`, `--text-sm`, `--border-width`.

## Rules

- **CD1** **Proposed must:** Pass the exact text to copy as `value` on `CodeBlockCopyButton`, without a prompt sign such as `$`.
- **CD2** **Proposed must:** Name the file or language in `CodeBlockTitle` when it is not clear from the text around it.
- **CD3** **Proposed must:** For changes, put each line in `CodeBlockLine` with `className="pl-6"`, so that the sign has space.
- **CD4** **Advice:** Wrap commands, and let code scroll.

## Accessibility

- The code can be reached and scrolled by keyboard. "Copied" is read out. Both are built in.

## Correct example

```tsx
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from "@/components/ui/code-block"

const command = "npm run build"

export default function Example() {
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>Terminal</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={command} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>{command}</CodeBlockContent>
    </CodeBlock>
  )
}
```

## Incorrect example

A prompt sign that people copy by mistake:

```tsx
<CodeBlock>
  <CodeBlockContent>$ npm run build</CodeBlockContent>
  <CodeBlockCopyButton value="$ npm run build" />
</CodeBlock>
```

Leave out the `$`, and put the button in `CodeBlockActions`.
