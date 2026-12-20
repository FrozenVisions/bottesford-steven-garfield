import { coverageMiles, origin, placeSlug, townPages } from "@/lib/places"
import { absoluteUrl, contact, faqs, seo, site, siteUrl } from "@/lib/site"

export function websiteNode() {
  const url = absoluteUrl("/")
  return {
    "@type": "WebSite",
    "@id": `${url}#website`,
    name: site.brand,
    url,
    inLanguage: "en-GB",
    publisher: { "@id": `${url}#business` },
    description: seo.description,
  }
}

export function organizationNode() {
  const url = absoluteUrl("/")
  return {
    "@type": "Organization",
    "@id": `${url}#organization`,
    name: site.brand,
    alternateName: ["Steven Gee", "Pink Moon"],
    url,
    email: contact.email,
    telephone: "+447359456528",
    logo: `${siteUrl()}/images/pink-moon-logo-480.webp`,
    image: `${siteUrl()}/og-image.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.place,
      postalCode: site.postcode,
      addressRegion: site.county,
      addressCountry: "GB",
    },
  }
}

export function localBusinessNode() {
  const url = absoluteUrl("/")
  const personId = `${url}#steven-gee`
  const businessId = `${url}#business`
  return {
    "@type": "LocalBusiness",
    "@id": businessId,
    name: site.brand,
    alternateName: ["Steven Gee", "Pink Moon"],
    founder: { "@id": personId },
    parentOrganization: { "@id": `${url}#organization` },
    description: seo.description,
    url,
    telephone: "+447359456528",
    email: contact.email,
    image: `${siteUrl()}/og-image.png`,
    logo: `${siteUrl()}/images/pink-moon-logo-480.webp`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.place,
      postalCode: site.postcode,
      addressRegion: site.county,
      addressCountry: "GB",
    },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: origin.lat,
          longitude: origin.lon,
        },
        geoRadius: `${coverageMiles} mi`,
      },
      { "@type": "Place", name: "Bottesford, Leicestershire" },
      { "@type": "Place", name: "Vale of Belvoir" },
      ...townPages().map((place) => ({
        "@type": "Place",
        name: `${place.name}, ${place.county}`,
        url: absoluteUrl(`/sell-vinyl-records/${placeSlug(place)}`),
      })),
    ],
    knowsAbout: ["1960s rock vinyl", "1970s rock vinyl", "vinyl record collections"],
    makesOffer: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Buying vinyl record collections",
        provider: { "@id": businessId },
      },
    },
  }
}

export function personNode() {
  const url = absoluteUrl("/")
  return {
    "@type": "Person",
    "@id": `${url}#steven-gee`,
    name: site.name,
    url,
    email: contact.email,
    telephone: "+447359456528",
    homeLocation: {
      "@type": "Place",
      name: "Bottesford",
      address: {
        "@type": "PostalAddress",
        addressLocality: site.place,
        postalCode: site.postcode,
        addressRegion: site.county,
        addressCountry: "GB",
      },
    },
  }
}

export function breadcrumbNode(
  items: { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function structuredData() {
  const url = absoluteUrl("/")
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(),
      organizationNode(),
      localBusinessNode(),
      websiteNode(),
      breadcrumbNode([{ name: "Pink Moon Records", path: "/" }]),
      {
        "@type": "FAQPage",
        "@id": `${url}#questions`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  }
}
