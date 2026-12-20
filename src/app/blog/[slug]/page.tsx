import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BlogEnquiry } from "@/components/blog-enquiry"
import { FaqList, faqJsonLd } from "@/components/faq-list"
import { Photo } from "@/components/photo"
import { SiteFooter, SiteHeader } from "@/components/site-chrome"
import { assetPath, formatDate, getAllPosts, getPost } from "@/lib/blog"
import { blogFaqs } from "@/lib/page-faqs"
import { absoluteUrl, siteUrl } from "@/lib/site"
import { breadcrumbNode } from "@/lib/structured-data"
import { socialMetadata } from "@/lib/social"

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params
  const post = getPost(slug)
  if (!post) return {}
  const title = post.seoTitle ?? `${post.title} | Pink Moon Records`
  const image = post.image
    ? {
        url: /^https?:\/\//.test(post.image) ? post.image : assetPath(post.image),
        alt: post.imageAlt ?? "The standing stones of Stonehenge under a wide sky, by Iryna Marienko on Unsplash",
      }
    : undefined
  return socialMetadata({
    title,
    description: post.description,
    path: `/blog/${post.slug}/`,
    type: "article",
    publishedTime: post.date,
    ...(image ? { image } : {}),
  })
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params
  const post = getPost(slug)
  if (!post) notFound()
  const url = absoluteUrl(`/blog/${post.slug}`)
  const faqs = blogFaqs()
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: { "@id": `${absoluteUrl("/")}#steven-gee`, "@type": "Person", name: "Steven Gee" },
        publisher: { "@type": "Organization", name: "Pink Moon Records", url: absoluteUrl("/") },
        mainEntityOfPage: url,
        url,
        ...(post.image
          ? {
              image: /^https?:\/\//.test(post.image)
                ? post.image
                : `${siteUrl()}${post.image.startsWith("/") ? post.image : `/${post.image}`}`,
            }
          : {}),
      },
      breadcrumbNode([
        { name: "Pink Moon Records", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ]),
      faqJsonLd(faqs, url),
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-5 pt-10 pb-32 sm:pb-20">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/" className="underline underline-offset-4">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/blog" className="underline underline-offset-4">Blog</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{post.title}</li>
          </ol>
        </nav>
        <article className="flex max-w-3xl flex-col gap-6">
          <header className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · Steven Gee
            </p>
            <h1 className="text-4xl leading-[1.05] text-balance sm:text-5xl">{post.title}</h1>
            <p className="text-lg leading-8">{post.summary}</p>
          </header>
          <BlogEnquiry place={post.place} />
          {post.image ? (
            <Photo
              src={post.image}
              alt={post.imageAlt ?? "The standing stones of Stonehenge under a wide sky, by Iryna Marienko on Unsplash"}
              className="w-full rounded-2xl object-cover"
              sizes="(min-width: 768px) 768px, 100vw"
              priority
            />
          ) : null}
          <div className="blog-body" dangerouslySetInnerHTML={{ __html: post.html }} />
          <FaqList items={faqs} heading="Questions about selling records" headingId="post-questions" />
          <p>
            <Link href="/blog" className="font-semibold underline underline-offset-4">← All posts</Link>
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
