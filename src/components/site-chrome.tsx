import Link from "next/link"
import { BrandName } from "@/components/brand-name"
import { ContactStrip } from "@/components/contact-strip"
import { MobileActions } from "@/components/mobile-actions"
import { PhotoCredits } from "@/components/photo-credits"
import { buttonVariants } from "@/components/ui/button"
import { contact, site } from "@/lib/site"
import { cn } from "cn"

export function SiteHeader() {
  return (
    <>
    <ContactStrip />
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pt-2 pb-1.5 sm:pt-3 sm:pb-2">
        <BrandName href="/" />
        <div className="mt-1 flex w-full items-center justify-between gap-3">
          <nav aria-label="Main" className="flex gap-4">
            <Link href="/sell-vinyl-records" className="text-sm font-semibold underline-offset-4 hover:underline">
              Places
            </Link>
            <Link href="/blog" className="text-sm font-semibold underline-offset-4 hover:underline">
              Blog
            </Link>
          </nav>
          <Link href="/#contact" className={cn(buttonVariants({ size: "lg" }), "hidden h-9 px-3.5 text-sm sm:inline-flex")}>
            Sell your records
          </Link>
        </div>
      </div>
    </header>
    </>
  )
}

export function SiteFooter() {
  return (
    <>
      <footer className="border-t border-border pb-24 sm:pb-0">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <p>
              {site.name}, {site.place}, {site.county}, {site.postcode}
            </p>
            <p className="flex gap-4">
              <Link href="/" className="underline underline-offset-4">Home</Link>
              <Link href="/blog" className="underline underline-offset-4">Blog</Link>
            </p>
            <p>Email {contact.email} (best) or call {contact.phoneDisplay}.</p>
            <p>Steven Gee. I buy vinyl.</p>
          </div>
          <p className="max-w-3xl leading-6"><PhotoCredits /></p>
        </div>
      </footer>
      <MobileActions quoteHref="/#contact" />
    </>
  )
}
