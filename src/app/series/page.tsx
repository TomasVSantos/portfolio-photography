import Link from "next/link";
import { getAllSeries } from "@/lib/photos";
import { Picture, print } from "../prints";
export const metadata = {
  title: "Series",
  alternates: { canonical: "/series/" },
};
export default function Page() {
  return (
    <section className="archive">
      <h1>Series</h1>
      <div className="switch">
        <Link href="/gallery">← All photographs</Link>
        <span>By series</span>
      </div>
      <div className="covers">
        {getAllSeries()
          .sort(
            (a, b) => Number(b.slug === "jamor") - Number(a.slug === "jamor"),
          )
          .map((a) => (
            <Link key={a.slug} href={"/series/" + a.slug}>
              <div>
                <Picture p={print(a.coverPhoto)} />
              </div>
              <h2>
                {a.name} <small>{a.photos.length}</small>
              </h2>
              <p>{a.description}</p>
            </Link>
          ))}
      </div>
    </section>
  );
}
