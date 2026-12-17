import assert from "node:assert/strict"
import { readdirSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { describe, it } from "node:test"
import { placeTitle } from "./place-meta"
import { allPlaces, compass, coverageMiles, placeBySlug, townPages } from "./places"
import { townCopy } from "./town-copy"

const origin = { lat: 52.941862, lon: -0.8017767 }
const earthMiles = 3958.7613

/** Straight-line miles and compass bearing, same rounding as places.ts. */
function measure(lat: number, lon: number) {
  const toRad = Math.PI / 180
  const lat1 = origin.lat * toRad
  const lat2 = lat * toRad
  const dLat = (lat - origin.lat) * toRad
  const dLon = (lon - origin.lon) * toRad
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2
  const miles = 2 * earthMiles * Math.asin(Math.sqrt(a))
  const y = Math.sin(dLon) * Math.cos(lat2)
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon)
  const bearing = Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360)
  return { miles, bearing }
}

/** OpenStreetMap place points, checked against Nominatim. Chesterfield is the Wikipedia town centre. */
const outerTowns: { slug: string; name: string; county: string; lat: number; lon: number }[] = [
  { slug: "mansfield", name: "Mansfield", county: "Nottinghamshire", lat: 53.144379, lon: -1.196416 },
  { slug: "derby", name: "Derby", county: "Derbyshire", lat: 52.923301, lon: -1.476549 },
  { slug: "worksop", name: "Worksop", county: "Nottinghamshire", lat: 53.304236, lon: -1.124617 },
  { slug: "spalding", name: "Spalding", county: "Lincolnshire", lat: 52.787626, lon: -0.15261 },
  { slug: "boston", name: "Boston", county: "Lincolnshire", lat: 52.977656, lon: -0.023799 },
  { slug: "chesterfield", name: "Chesterfield", county: "Derbyshire", lat: 53.235, lon: -(1 + 25 / 60 + 16 / 3600) },
  { slug: "peterborough", name: "Peterborough", county: "Cambridgeshire", lat: 52.572577, lon: -0.242734 },
]

const sellerTowns = ["Grantham", "Sleaford", "Lincoln", "Nottingham", "Stamford", "Newark-on-Trent"]

function sourceFiles(dir: string): string[] {
  const skip = new Set(["node_modules", ".next", "out", "coverage", ".git"])
  const found: string[] = []
  for (const entry of readdirSync(dir)) {
    if (skip.has(entry)) continue
    const full = path.join(dir, entry)
    const info = statSync(full)
    if (info.isDirectory()) {
      found.push(...sourceFiles(full))
      continue
    }
    if (/\.(test|spec)\.[cm]?[jt]sx?$/.test(entry)) continue
    if (/\.(tsx?|md|json)$/.test(entry)) found.push(full)
  }
  return found
}

describe("50 mile coverage", () => {
  it("keeps every published place inside 50 miles of Bottesford", () => {
    assert.equal(coverageMiles, 50)
    for (const place of allPlaces()) {
      assert.ok(
        place.miles <= coverageMiles,
        `${place.name} is ${place.miles} miles, past the stated round`
      )
    }
    assert.equal(
      allPlaces().some((place) => /lynn|grimsby|sheffield/i.test(place.name)),
      false
    )
  })

  it("publishes a page for each checked town inside the round", () => {
    for (const town of outerTowns) {
      const measured = measure(town.lat, town.lon)
      assert.ok(measured.miles < coverageMiles, `${town.name} measured ${measured.miles}`)
      assert.ok(measured.miles > 20, `${town.name} should be one of the further towns`)
      const place = placeBySlug(town.slug)
      assert.ok(place, `missing ${town.slug}`)
      assert.equal(place.name, town.name)
      assert.equal(place.county, town.county)
      assert.ok(Math.abs(place.miles - measured.miles) < 0.02, `${town.name} miles`)
      assert.equal(place.bearing, measured.bearing % 360)
      assert.ok(townPages().some((page) => page.name === town.name))
      assert.equal(compass(place.bearing), compass(measured.bearing))
      assert.ok(townCopy[town.slug], `missing copy for ${town.slug}`)
      assert.match(townCopy[town.slug].paragraphs.join(" "), /50 miles/)
    }
  })

  it("does not leave a 30 mile claim anywhere on the site", () => {
    const root = path.resolve(import.meta.dirname, "../..")
    const hits: string[] = []
    for (const file of sourceFiles(root)) {
      const text = readFileSync(file, "utf8")
      if (/30[-\s]?mile/i.test(text)) hits.push(path.relative(root, file))
    }
    assert.deepEqual(hits, [])
  })
})

describe("seller-intent titles", () => {
  it("titles the named town pages as a place to sell your vinyl", () => {
    for (const name of sellerTowns) {
      const title = placeTitle(name)
      assert.match(title, /^Sell Your Vinyl/)
      assert.match(title, new RegExp(name.replace("-", "\\-")))
      assert.ok(title.length >= 50 && title.length <= 60, `${name} ${title.length}: ${title}`)
    }
    for (const place of townPages()) {
      const title = placeTitle(place.name)
      assert.match(title, /^Sell Your Vinyl/)
    }
  })

  it("describes the priority towns as selling a collection at home", () => {
    const descriptions: Record<string, string> = {
      grantham: "Grantham",
      sleaford: "Sleaford",
      lincoln: "Lincoln",
      nottingham: "Nottingham",
      stamford: "Stamford",
      "newark-on-trent": "Newark-on-Trent",
    }
    for (const [slug, name] of Object.entries(descriptions)) {
      const description = townCopy[slug].description
      assert.match(description, new RegExp(`^Sell your vinyl records in ${name}`))
      assert.match(description, /home/i)
      assert.ok(
        description.length >= 150 && description.length <= 160,
        `${slug} description is ${description.length}`
      )
    }
  })
})

describe("enquiry form source", () => {
  it("does not hand the form off to mailto or the local json route", () => {
    const root = path.resolve(import.meta.dirname, "../..")
    const form = readFileSync(path.join(root, "src/components/enquiry-form.tsx"), "utf8")
    assert.equal(/location\.href\s*=\s*[`'"]mailto:/.test(form), false)
    assert.equal(form.includes("/api/enquiry"), false)
    assert.match(form, /sendEnquiry/)
    assert.match(form, /_honey/)
  })
})
