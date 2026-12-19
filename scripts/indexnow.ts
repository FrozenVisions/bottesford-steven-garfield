/**
 * Ping IndexNow for new, updated, or removed URLs.
 *
 *   npx tsx scripts/indexnow.ts
 *   npx tsx scripts/indexnow.ts https://pinkmoonrecords.co.uk/blog/example/
 *   npx tsx scripts/indexnow.ts --removed https://pinkmoonrecords.co.uk/old-page/
 *
 * With no URLs, the script reads https://pinkmoonrecords.co.uk/sitemap.xml
 * and submits every listed page. The key file must already be live at
 * https://pinkmoonrecords.co.uk/<key>.txt
 */
import { getAllPosts } from "../src/lib/blog"
import { indexNowEndpoint, indexNowHost, indexNowKey, indexNowKeyLocation } from "../src/lib/indexnow"
import { placeSlug, townPages } from "../src/lib/places"

const site = `https://${indexNowHost}`

function usage() {
  console.log(`Usage:
  npx tsx scripts/indexnow.ts
  npx tsx scripts/indexnow.ts <url> [url...]
  npx tsx scripts/indexnow.ts --removed <url> [url...]`)
}

function localUrls() {
  return [
    `${site}/`,
    `${site}/sell-vinyl-records/`,
    ...townPages().map((place) => `${site}/sell-vinyl-records/${placeSlug(place)}/`),
    `${site}/blog/`,
    ...getAllPosts().map((post) => `${site}/blog/${post.slug}/`),
  ]
}

async function sitemapUrls() {
  try {
    const response = await fetch(`${site}/sitemap.xml`)
    if (!response.ok) return localUrls()
    const xml = await response.text()
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
    return urls.length > 0 ? urls : localUrls()
  } catch {
    return localUrls()
  }
}

function assertOwnHost(urls: string[]) {
  for (const url of urls) {
    let parsed: URL
    try {
      parsed = new URL(url)
    } catch {
      throw new Error(`Not a URL: ${url}`)
    }
    if (parsed.host !== indexNowHost) {
      throw new Error(`URL is not on ${indexNowHost}: ${url}`)
    }
  }
}

async function submit(urls: string[]) {
  assertOwnHost(urls)
  const body = {
    host: indexNowHost,
    key: indexNowKey,
    keyLocation: indexNowKeyLocation,
    urlList: urls,
  }
  const response = await fetch(indexNowEndpoint, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  })
  const text = await response.text()
  console.log(`IndexNow ${response.status} for ${urls.length} URL(s)`)
  if (text.trim()) console.log(text.trim())
  if (!response.ok && response.status !== 202) {
    process.exitCode = 1
  }
}

async function main() {
  const args = process.argv.slice(2)
  if (args.includes("--help") || args.includes("-h")) {
    usage()
    return
  }
  const urls = args.filter((arg) => arg !== "--removed")
  const list = urls.length > 0 ? urls : await sitemapUrls()
  if (list.length === 0) {
    throw new Error("No URLs to submit.")
  }
  await submit(list)
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
