import { FileTextIcon, ImageIcon, XIcon } from "lucide-react"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment"
import { Spinner } from "@/components/ui/spinner"

const states = [
  { state: "idle", note: "Ready to upload" },
  { state: "uploading", note: "Uploading, 40%" },
  { state: "processing", note: "Scanning" },
  { state: "error", note: "Too large. The limit is 10 MB" },
  { state: "done", note: "PDF, 2 MB" },
] as const
const sizes = ["default", "sm", "xs"] as const

export default function AttachmentDemo() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <AttachmentGroup>
        {states.map(({ state, note }) => (
          <Attachment key={state} state={state} orientation="horizontal">
            <AttachmentMedia variant="icon">
              {state === "uploading" || state === "processing" ? <Spinner /> : <FileTextIcon />}
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>Contract.pdf</AttachmentTitle>
              <AttachmentDescription>{note}</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label={`Remove Contract.pdf, ${state}`}>
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        ))}
      </AttachmentGroup>
      <AttachmentGroup className="items-start">
        {sizes.map((size) => (
          <Attachment key={size} size={size}>
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>Size {size}</AttachmentTitle>
              <AttachmentDescription>PDF, 2 MB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        ))}
        <Attachment orientation="vertical">
          <AttachmentTrigger aria-label="Open Photo.jpg" />
          <AttachmentMedia variant="image">
            <ImageIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Photo.jpg</AttachmentTitle>
            <AttachmentDescription>Vertical</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </AttachmentGroup>
    </div>
  )
}
