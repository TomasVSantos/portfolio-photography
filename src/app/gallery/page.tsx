import Link from "next/link";
import { getAllPhotos } from "@/lib/photos";
import { print } from "../prints";
import { Archive } from "../reader";
export const metadata = {
  title: "Photographs",
  alternates: { canonical: "/gallery/" },
};
export default function Page() {
  return (
    <section className="archive">
      <h1>Photographs</h1>
      <div className="switch">
        <span>All photographs</span>
        <Link href="/series">By series →</Link>
      </div>
      <Archive photos={getAllPhotos().map(print)} />
      <aside>
        <Link className="ink" href="/gear">
          Camera bag →
        </Link>
      </aside>
    </section>
  );
}
