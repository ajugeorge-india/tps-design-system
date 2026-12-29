import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted [&[class*='_size-']]:shrink-0", className)}
      {...props}
    />
  )
}

export { Skeleton }
