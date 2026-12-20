import fs from "node:fs"
import path from "node:path"
import { marked } from "marked"
import { placeBySlug } from "@/lib/places"

export type BlogPost = {
  slug: string
  title: string
  seoTitle?: string
  date: string
  description: string
  summary: string
  image?: string
  imageAlt?: string
  place?: string
  html: string
}

const blogDir = path.join(process.cwd(), "content", "blog")

function parseFrontmatter(source: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source)
  if (!match) return { data: {} as Record<string, string>, body: source }
  const data: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const field = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line)
    if (!field) continue
    data[field[1]] = field[2].trim().replace(/^(["'])(.*)\1$/, "$2")
  }
  return { data, body: match[2] }
}

/** Every post in content/blog (README.md excluded), newest first. */
export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(blogDir)) return []
  return fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith(".md") && file.toLowerCase() !== "readme.md")
    .map((file) => {
      const { data, body } = parseFrontmatter(fs.readFileSync(path.join(blogDir, file), "utf8"))
      const slug = file.replace(/\.md$/, "")
      if (!data.title || !data.date || !data.description || !data.summary) {
        throw new Error(`content/blog/${file} needs title, date, description and summary in its frontmatter`)
      }
      const title = data.seoTitle || `${data.title} | Pink Moon Records`
      if (title.length < 50 || title.length > 60) {
        throw new Error(`content/blog/${file} title is ${title.length} characters; set seoTitle to 50–60`)
      }
      if (data.description.length < 150 || data.description.length > 160) {
        throw new Error(`content/blog/${file} description is ${data.description.length} characters; aim for 150–160`)
      }
      if (data.place && !placeBySlug(data.place)) {
        throw new Error(`content/blog/${file} place "${data.place}" is not a town with a page`)
      }
      return {
        slug,
        title: data.title,
        seoTitle: title,
        date: data.date,
        description: data.description,
        summary: data.summary,
        image: data.image || undefined,
        imageAlt: data.imageAlt || undefined,
        place: data.place || undefined,
        html: marked.parse(body, { async: false }) as string,
      }
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

export function getPost(slug: string) {
  return getAllPosts().find((post) => post.slug === slug)
}

/** Prefix a site-relative image path with the GitHub Pages base path. */
export function assetPath(src: string) {
  if (/^https?:\/\//.test(src)) return src
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  return `${base}${src.startsWith("/") ? "" : "/"}${src}`
}

export function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}
