import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const headingSizes = {
  1: "text-4xl font-bold",
  2: "text-3xl font-semibold",
  3: "text-2xl font-semibold",
  4: "text-xl font-semibold",
}

function Heading({
  level,
  className,
  ...props
}: React.ComponentProps<"h1"> & { level: 1 | 2 | 3 | 4 }) {
  const Tag = `h${level}` as const
  return (
    <Tag
      data-slot="heading"
      data-level={level}
      className={cn(
        "font-heading tracking-tight text-balance",
        headingSizes[level],
        className
      )}
      {...props}
    />
  )
}

const textVariants = cva("text-pretty", {
  variants: {
    variant: {
      body: "text-base",
      lead: "text-lg text-muted-foreground",
      small: "text-sm",
      muted: "text-sm text-muted-foreground",
    },
  },
  defaultVariants: {
    variant: "body",
  },
})

function Text({
  className,
  variant = "body",
  ...props
}: React.ComponentProps<"p"> & VariantProps<typeof textVariants>) {
  return (
    <p
      data-slot="text"
      data-variant={variant}
      className={cn(textVariants({ variant }), className)}
      {...props}
    />
  )
}

function List({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="list"
      className={cn(
        "ml-6 flex list-disc flex-col gap-2 text-base marker:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function Blockquote({
  className,
  ...props
}: React.ComponentProps<"blockquote">) {
  return (
    <blockquote
      data-slot="blockquote"
      className={cn(
        "border-l pl-4 text-base text-muted-foreground italic",
        className
      )}
      {...props}
    />
  )
}

function InlineCode({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      data-slot="inline-code"
      className={cn(
        "rounded-sm bg-muted px-1 py-0.5 font-mono text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Heading, Text, List, Blockquote, InlineCode }
