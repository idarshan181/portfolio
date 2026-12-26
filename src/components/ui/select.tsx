import * as React from "react"

import { cn } from "@/lib/utils"

/** The browser's own select: phones open their own picker, and it needs no script. */
const Select = React.forwardRef<HTMLSelectElement, React.ComponentProps<"select">>(
  ({ className, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          className={cn(
            "flex h-9 w-full appearance-none rounded-md border border-input bg-transparent px-3 py-1 pr-12 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 has-[option[value='']:checked]:text-muted-foreground md:text-sm",
            className
          )}
          ref={ref}
          {...props}
        />
        <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2">
          <path d="m3 5.5 5 5 5-5" />
        </svg>
      </div>
    )
  }
)
Select.displayName = "Select"

export { Select }
