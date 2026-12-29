import { ArrowUpIcon, CopyIcon, EyeIcon, SearchIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"

export default function InputGroupDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search" placeholder="Search" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>12 results</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Link" defaultValue="example.com/team" readOnly />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy the link">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Coupon" placeholder="Coupon" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="xs" type="reset">
            Clear
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Password" type="password" placeholder="Password" aria-invalid />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-sm" type="button" aria-label="Show the password">
            <EyeIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup className="sm:col-span-2">
        <InputGroupAddon align="block-start">
          <InputGroupText>Reply to Ana</InputGroupText>
        </InputGroupAddon>
        <InputGroupTextarea aria-label="Reply" placeholder="Write a reply" />
        <InputGroupAddon align="block-end">
          <InputGroupButton size="sm" variant="default" type="submit" className="ml-auto">
            Send
            <ArrowUpIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
