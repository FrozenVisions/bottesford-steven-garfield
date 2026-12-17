import type { Metadata } from "next"
import Link from "next/link"
import { EmailLink } from "@/components/email-link"
import { EnquiryForm } from "@/components/enquiry-form"
import { SiteFooter, SiteHeader } from "@/components/site-chrome"
import { buttonVariants } from "@/components/ui/button"
import { placeSlug, townPages } from "@/lib/places"
import { absoluteUrl, contact, site } from "@/lib/site"
import { socialMetadata } from "@/lib/social"
import { cn } from "cn"

const title = "Sell Vinyl Records in These Places | Pink Moon Records"
const description =
  "Sell your vinyl records near Bottesford. Steven Gee of Pink Moon Records buys collections at your home, within 50 miles, including Nottingham, Lincoln and Grantham."

export const metadata: Metadata = {
  ...socialMetadata({
    title,
    description,
    path: "/sell-vinyl-records/",
    keywords: [
      "sell vinyl records",
      "record buyer",
      "vinyl collection buyer",
      "Pink Moon Records",
      "Steven Gee",
    ],
    image: {
      url: "/images/record-bins.webp",
      alt: "Rows of vinyl records in boxes",
    },
  }),
  robots: { index: true, follow: true },
}

export default function SellVinylRecordsPage() {
  const places = townPages()
  const url = absoluteUrl("/sell-vinyl-records")
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Pink Moon Records", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Sell vinyl records", item: url },
        ],
      },
      {
        "@type": "ItemList",
        name: "Places with a page",
        itemListElement: places.map((place, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${place.name}, ${place.county}`,
          url: absoluteUrl(`/sell-vinyl-records/${placeSlug(place)}`),
        })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-5 pt-5 pb-16 sm:pt-6 sm:pb-20">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="underline underline-offset-4">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Sell vinyl records</li>
          </ol>
        </nav>

        <section className="flex max-w-3xl flex-col gap-4">
          <h1 className="text-4xl leading-[1.05] text-balance uppercase sm:text-5xl">
            Sell your vinyl records
          </h1>
          <p className="text-lg leading-8 text-muted-foreground">
            I am Steven Gee. Pink Moon Records is just me, at home in {site.place}, {site.postcode}.
            There is no shop. I buy vinyl record collections and I come to your home.
          </p>
          <p className="leading-7 text-muted-foreground">
            I buy within about 50 miles of Bottesford. These pages run from the villages nearby out to Derby, Peterborough, Mansfield, Boston, Spalding, Chesterfield and Worksop, as well as Nottingham, Leicester, Lincoln and the towns between. I cover the villages around them as well. Anywhere nearby is fine for a few records, and I will travel any distance for a good collection. If the house is in Bottesford itself, start from the <Link href="/" className="underline underline-offset-4">home page</Link>.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "h-11 px-4 text-sm")}>
              Get a quote
            </a>
            <a href={contact.phoneHref} className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-11 px-4 text-sm")}>
              Call {contact.phoneDisplay}
            </a>
          </div>
        </section>

        <ul className="flex flex-wrap gap-3">
          {places.map((place) => (
            <li key={place.name}>
              <Link
                href={`/sell-vinyl-records/${placeSlug(place)}`}
                className="inline-block border border-foreground px-4 py-2 underline-offset-4 hover:underline"
              >
                Sell vinyl in {place.name}
                <span className="text-muted-foreground"> · {place.county}</span>
              </Link>
            </li>
          ))}
        </ul>

        <section id="contact" className="grid grid-cols-1 gap-8 [&>*]:min-w-0 rounded-3xl border border-border bg-card p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl">Get a quote</h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Tell me the place. A short note is enough. No full list is needed, as I can come round and look. My card is also on the notice board at {site.hall}.
            </p>
            <p className="mt-3 leading-7">
              <a className="underline decoration-primary underline-offset-4" href={contact.phoneHref}>
                Call {contact.phoneDisplay}
              </a>
              <br />
              <EmailLink />
            </p>
          </div>
          <div className="min-w-0 border border-border bg-background p-4 sm:p-7">
            <EnquiryForm defaultPlace="Bottesford" pageLabel="Places" pagePath="/sell-vinyl-records/" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
