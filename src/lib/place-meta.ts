const brand = " | Pink Moon Records"

/** Document title for an area page, kept to about 50–60 characters. */
export function placeTitle(name: string) {
  const candidates = [
    `Sell Your Vinyl Records in ${name}${brand}`,
    `Sell Your Vinyl in ${name}${brand}`,
    `Sell Vinyl Records in ${name}${brand}`,
    `Sell Vinyl in ${name}${brand}`,
    `Selling Vinyl Records in ${name}${brand}`,
  ]
  const title = candidates.find((item) => item.length >= 50 && item.length <= 60)
  if (!title) {
    throw new Error(`Area title for ${name} has no 50–60 character form`)
  }
  return title
}
