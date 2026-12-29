import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

const panel = "flex h-full items-center justify-center text-sm"

export default function ResizableDemo() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <div className="h-40 rounded-lg border">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="30%" minSize="20%">
            <div className={panel}>List</div>
          </ResizablePanel>
          <ResizableHandle withHandle aria-label="Resize the list" />
          <ResizablePanel>
            <div className={panel}>Details</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
      <div className="h-40 rounded-lg border">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="50%" minSize="20%">
            <div className={panel}>Editor</div>
          </ResizablePanel>
          <ResizableHandle aria-label="Resize the editor" />
          <ResizablePanel>
            <div className={panel}>Results</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}
