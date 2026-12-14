import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import { getPhotoImage } from "@/lib/images";
import { getAllPhotos, getPhoto, getAllSeries } from "@/lib/photos";
import {
  createPageMetadata,
  getPhotoDescription,
  getPhotoJsonLd,
  getPhotoMetadataImage,
  getPhotoSeoTitle,
} from "@/lib/seo";

type PhotoPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPhotos().map((photo) => ({ slug: photo.slug }));
}

export async function generateMetadata({
  params,
}: PhotoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const photo = getPhoto(slug);
  if (!photo) return {};
  const image = getPhotoImage(photo);
  return createPageMetadata({
    title: getPhotoSeoTitle(photo),
    description: getPhotoDescription(photo),
    pathname: `/photos/${photo.slug}`,
    image: getPhotoMetadataImage(image),
    type: "article",
  });
}

export default async function PhotoPage({ params }: PhotoPageProps) {
  const { slug } = await params;
  const photo = getPhoto(slug);
  if (!photo) notFound();

  const series = getAllSeries().find((a) =>
    a.photos.some((p) => p.slug === slug),
  )!;
  const index = getAllPhotos().map(
    ({ slug, title, location, date, category, series, alt, tags }) => ({
      slug,
      title,
      location,
      date,
      category,
      series,
      alt,
      tags,
    }),
  );
  const group = {
    name: series.name,
    slug: series.slug,
    order: series.photos.map((p) => p.slug),
  };
  return (
    <section className="detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPhotoJsonLd(photo)).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <Reader photo={print(photo)} index={index} group={group}>
        <h1>{photo.title}</h1>
        <small>
          {photo.location} · {photo.date.slice(0, 10)}
        </small>
        <MDXRemote source={photo.story} />
        <small>{[photo.camera, photo.lens].filter(Boolean).join(" · ")}</small>
        {slug === "berwick-street" && (
          <p>
            <Link href="/engineering">How this image loads →</Link>
          </p>
        )}
      </Reader>
    </section>
  );
}
import { Reader } from "../../reader";
import { print } from "../../prints";
