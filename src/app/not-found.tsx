import Link from "next/link"
import { SiteFooter, SiteHeader } from "@/components/site-chrome"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-5 pt-10 pb-28 sm:pb-20">
        <h1 className="text-4xl">Page not found</h1>
        <p className="max-w-2xl leading-7 text-muted-foreground">
          That page is not on this site. I am Steven Gee of Pink Moon Records, and I buy vinyl record collections.
        </p>
        <p>
          <Link href="/" className="font-semibold underline underline-offset-4">
            Back to the home page
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
