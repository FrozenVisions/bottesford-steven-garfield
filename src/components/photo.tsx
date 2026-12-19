import { photoAsset } from "@/lib/photos"

/** Plain <img> for static GitHub Pages: prefixes the Pages base path. */
export function Photo({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 960px, 100vw",
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  const asset = photoAsset(src)
  const mobileSrc =
    asset && asset.width > 800 ? src.replace(/\.webp$/, "-800.webp") : src
  const href = `${base}${mobileSrc}`
  const srcSet = asset
    ? asset.srcSet
        .split(", ")
        .map((part) => {
          const [path, width] = part.split(" ")
          return `${base}${path} ${width}`
        })
        .join(", ")
    : undefined
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={href}
      srcSet={srcSet}
      sizes={asset ? sizes : undefined}
      width={asset?.width}
      height={asset?.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  )
}
