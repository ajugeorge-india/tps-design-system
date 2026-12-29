import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"

const sizes = ["sm", "default", "lg"] as const

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {sizes.map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>MR</AvatarFallback>
          <AvatarBadge role="img" aria-label="Online" />
        </Avatar>
      ))}
      <AvatarGroup>
        {["AK", "JD", "SL"].map((initials) => (
          <Avatar key={initials}>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+4</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}
