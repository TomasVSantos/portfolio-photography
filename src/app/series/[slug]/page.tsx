import { getAllSeries, getSeries } from "@/lib/photos";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Archive } from "../../reader";
import { print } from "../../prints";
import {
  createPageMetadata,
  getSeriesDescription,
  getSeriesSeoTitle,
} from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return getAllSeries().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const a = getSeries((await params).slug);
  if (a)
    return createPageMetadata({
      title: getSeriesSeoTitle(a),
      description: getSeriesDescription(a),
      pathname: "/series/" + a.slug,
    });
}
export default async function Page({ params }: Props) {
  const a = getSeries((await params).slug);
  if (!a) notFound();
  return (
    <section className="archive">
      <Link className="return" href="/series">
        ← All series
      </Link>
      <h1>{a.name}</h1>
      <p>{a.description}</p>
      <Archive series photos={a.photos.map(print)} />
    </section>
  );
}
