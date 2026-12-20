export type PhotoAsset = {
  src: string
  width: number
  height: number
  srcSet: string
}

const files: Record<string, { width: number; height: number }> = {
  "/images/castlerigg-circle.webp": { width: 1280, height: 720 },
  "/images/druid-stonehenge.webp": { width: 1200, height: 800 },
  "/images/druid-stones-sky.webp": { width: 1000, height: 1500 },
  "/images/holding-record.webp": { width: 1400, height: 934 },
  "/images/oak-in-the-mist.webp": { width: 1280, height: 838 },
  "/images/pink-moon.webp": { width: 1400, height: 933 },
  "/images/record-bins.webp": { width: 1400, height: 934 },
  "/images/record-shelves.webp": { width: 1120, height: 1400 },
  "/images/record-shop-crates.webp": { width: 1400, height: 934 },
  "/images/stanton-drew-moon.webp": { width: 1280, height: 960 },
  "/images/turntable-needle.webp": { width: 1400, height: 934 },
}

function variantPath(src: string, width: number) {
  return src.replace(/\.webp$/, `-${width}.webp`)
}

/** Sized WebP sources for a photo already stored in public/images. */
export function photoAsset(src: string): PhotoAsset | null {
  const file = files[src]
  if (!file) return null
  const widths = [400, 800, file.width].filter(
    (width, index, all) => width <= file.width && all.indexOf(width) === index
  )
  const srcSet = widths
    .map((width) => {
      const href = width === file.width ? src : variantPath(src, width)
      return `${href} ${width}w`
    })
    .join(", ")
  return { src, width: file.width, height: file.height, srcSet }
}
