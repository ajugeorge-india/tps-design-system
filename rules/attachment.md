---
status: draft
reviewer:
reviewedOn:
adviceHash:
sourceHash:
---

# attachment

## Status

Draft. The facts are correct. The advice is a suggestion until a person approves it.

## Summary

Shows a file or image that belongs to a message or form, with its name, details, and upload state.

Use `horizontal` for files, and `vertical` for images. The sizes `default`, `sm`, and `xs` fit a
page, a message, and a line above a text box.

## Usage

### When to use

- Files that someone added to a message or form.
- Files that came with a message, which open when pressed.

### When not to use

- For a list of files with columns such as size and owner. Use `table`.
- To choose a file. Use `input` with `type="file"`.

## States

| State | What people see | How to set it |
|---|---|---|
| Idle | A dashed edge | `state="idle"` |
| Uploading | A name that shimmers | `state="uploading"`, with `Spinner` in `AttachmentMedia` |
| Processing | A name that shimmers | `state="processing"`, with `Spinner` in `AttachmentMedia` |
| Error | A red edge, icon, and description | `state="error"` |
| Done | The normal look | Nothing to do. `done` is the default |

## Import

```tsx
import {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentTrigger,
} from "@/components/ui/attachment"
```

## Variants and sizes

| Part | Option | Values |
|---|---|---|
| `Attachment` | `size` | `default` (default), `sm`, `xs` |
| `Attachment` | `orientation` | `horizontal` (default), `vertical` |
| `Attachment` | `state` | `idle`, `uploading`, `processing`, `error`, `done` (default) |
| `AttachmentMedia` | `variant` | `icon` (default), `image` |

`AttachmentAction` also takes `variant` and `size` from `Button`.

## Tokens used

`--foreground`, `--card`, `--card-foreground`, `--muted`, `--muted-foreground`, `--destructive`, `--ring`, `--radius-md`, `--radius-lg`, `--radius-xl`, `--text-xs`, `--text-sm`, `--border-width`.

## Rules

- **AT1** **Proposed must:** Set `state`, and write the same state in `AttachmentDescription`, such as "Uploading, 40%". The look alone is not enough.
- **AT2** **Proposed must:** In the error state, say why it failed and what works, such as "Too large. The limit is 10 MB".
- **AT3** **Proposed must:** Give each `AttachmentAction` an `aria-label` that names the file, such as "Remove Contract.pdf".
- **AT4** **Proposed must:** To open a file by pressing anywhere on it, add one `AttachmentTrigger` with an `aria-label`. Do not put `onClick` on `Attachment`.
- **AT5** **Advice:** Put several attachments in `AttachmentGroup`. It scrolls sideways when there are too many.

## Accessibility

- The name is cut off when it is long. Put the full name in the `aria-label` of the trigger.

## Correct example

```tsx
import { FileTextIcon, XIcon } from "lucide-react"
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"

export default function Example() {
  return (
    <AttachmentGroup>
      <Attachment>
        <AttachmentMedia>
          <FileTextIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Contract.pdf</AttachmentTitle>
          <AttachmentDescription>PDF, 2 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove Contract.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="error">
        <AttachmentMedia>
          <FileTextIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Video.mov</AttachmentTitle>
          <AttachmentDescription>Too large. The limit is 10 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  )
}
```

## Incorrect example

An error that is only a color, and a button without a name:

```tsx
<Attachment state="error">
  <AttachmentTitle>Video.mov</AttachmentTitle>
  <AttachmentAction><XIcon /></AttachmentAction>
</Attachment>
```

Say why it failed in `AttachmentDescription`, and give the button an `aria-label`.
