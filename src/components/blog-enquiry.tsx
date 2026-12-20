import Link from "next/link"
import { EmailLink } from "@/components/email-link"
import { buttonVariants } from "@/components/ui/button"
import { placeBySlug, placeSlug } from "@/lib/places"
import { contact } from "@/lib/site"
import { cn } from "cn"

/** A clear path from a blog post to the form and, where there is one, the town page. */
export function BlogEnquiry({ place }: { place?: string }) {
  const town = place ? placeBySlug(place) : undefined
  const formHref = town ? `/sell-vinyl-records/${placeSlug(town)}/#contact` : "/#contact"
  return (
    <aside className="border-2 border-foreground bg-card p-5 sm:p-6">
      <h2 className="text-2xl">Ask me what I can pay</h2>
      <p className="mt-3 leading-7 text-muted-foreground">
        Tell me what you have. A short note is enough, with a phone number or an email. The form sends it straight to me.
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Link href={formHref} className={cn(buttonVariants({ size: "lg" }), "h-11 px-4 text-sm")}>
          Get a quote
        </Link>
        <a href={contact.phoneHref} className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-11 px-4 text-sm")}>
          Call {contact.phoneDisplay}
        </a>
      </div>
      <p className="mt-4 leading-7 text-muted-foreground">
        {town ? (
          <>
            There is a page for{" "}
            <Link href={`/sell-vinyl-records/${placeSlug(town)}`} className="text-foreground underline underline-offset-4">
              selling vinyl records in {town.name}
            </Link>
            .{" "}
          </>
        ) : (
          <>
            The{" "}
            <Link href="/sell-vinyl-records" className="text-foreground underline underline-offset-4">
              places I visit
            </Link>{" "}
            are listed town by town.{" "}
          </>
        )}
        Or email <EmailLink className="text-foreground" />.
      </p>
    </aside>
  )
}
