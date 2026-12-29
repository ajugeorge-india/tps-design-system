import { ChevronRightIcon, FileTextIcon, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

const variants = ["default", "outline", "muted"] as const
const sizes = ["default", "sm", "xs"] as const

export default function ItemDemo() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <div className="flex flex-col gap-4">
        {variants.map((variant) => (
          <Item key={variant} variant={variant}>
            <ItemMedia variant="icon">
              <FileTextIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Invoice, {variant}</ItemTitle>
              <ItemDescription>Due in 14 days</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm">
                Open
              </Button>
            </ItemActions>
          </Item>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        {sizes.map((size) => (
          <Item key={size} variant="outline" size={size} render={<a href="#item" />}>
            <ItemContent>
              <ItemTitle>Link, size {size}</ItemTitle>
            </ItemContent>
            <ItemActions>
              <ChevronRightIcon />
            </ItemActions>
          </Item>
        ))}
      </div>
      <Item variant="outline">
        <ItemHeader>Shared with you</ItemHeader>
        <ItemMedia variant="image">
          <ImageIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Photo.jpg</ItemTitle>
        </ItemContent>
        <ItemFooter>Added today</ItemFooter>
      </Item>
      <ItemGroup>
        {["Ana Kovač", "John Doe"].map((name, index) => (
          <div key={name} role="listitem">
            {index > 0 && <ItemSeparator />}
            <Item size="sm">
              <ItemMedia variant="default">{name[0]}</ItemMedia>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
              </ItemContent>
            </Item>
          </div>
        ))}
      </ItemGroup>
    </div>
  )
}
