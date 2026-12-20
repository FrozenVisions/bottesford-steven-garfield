import type { Metadata } from "next"
import { Cinzel, Outfit } from "next/font/google"
import "./globals.css"
import { seo, siteUrl } from "@/lib/site"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
})

const shareImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Pink Moon Records. I am Steven Gee, and I buy vinyl collections for my own shelves, mainly 1960s and 1970s rock. Email diotima2003@yahoo.co.uk or call 07359 456528.",
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: "Steven Gee" }],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/rss.xml" },
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    locale: "en_GB",
    siteName: "Pink Moon Records",
    url: "/",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [shareImage],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${outfit.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  )
}
