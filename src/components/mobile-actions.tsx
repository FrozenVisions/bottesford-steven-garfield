import { buttonVariants } from "@/components/ui/button"
import { contact } from "@/lib/site"
import { cn } from "cn"

/** Sticky quote and call bar for phones. Hidden from sm up. */
export function MobileActions({ quoteHref }: { quoteHref: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background p-3 sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={quoteHref} className={cn(buttonVariants({ size: "lg" }), "h-12 px-2 text-sm")}>
          Get a quote
        </a>
        <a
          href={contact.phoneHref}
          className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-12 flex-col gap-0 px-2 text-sm leading-tight")}
        >
          <span>Call</span>
          <span>{contact.phoneDisplay}</span>
        </a>
      </div>
    </div>
  )
}
