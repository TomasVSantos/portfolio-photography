import type { Photo } from "@/types/photo";
export function print(p: Photo) {
  const { slug, title, location, date, alt, category, series, image } = p;
  return {
    slug,
    title,
    location,
    date,
    alt,
    category,
    tags: p.tags,
    series,
    src: image.fallback,
    srcSet: image.variants.map((v) => v.src + " " + v.width + "w").join(", "),
    width: image.width,
    height: image.height,
  };
}
export function Picture({
  p,
  eager = false,
  sizes = "(max-width:700px) 48vw, 29vw",
}: {
  p: ReturnType<typeof print>;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element -- Uses precomputed responsive WebP variants. */
    <img
      alt={p.alt}
      data-photo={p.slug}
      width={p.width}
      height={p.height}
      srcSet={p.srcSet}
      sizes={sizes}
      src={p.src}
      loading={eager ? "eager" : "lazy"}
    />
  );
}
