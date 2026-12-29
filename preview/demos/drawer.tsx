import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

const edges = [
  { swipeDirection: "down", label: "Bottom" },
  { swipeDirection: "up", label: "Top" },
  { swipeDirection: "left", label: "Left" },
  { swipeDirection: "right", label: "Right" },
] as const

export default function DrawerDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      {edges.map(({ swipeDirection, label }) => (
        <Drawer key={label} swipeDirection={swipeDirection} showSwipeHandle={swipeDirection === "down"}>
          <DrawerTrigger render={<Button variant="outline" />}>{label}</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Filters</DrawerTitle>
              <DrawerDescription>Swipe {swipeDirection} to close.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Show results</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  )
}
