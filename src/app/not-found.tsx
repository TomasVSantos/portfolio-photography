import Link from "next/link";
export default function Missing() {
  return (
    <section className="note compact">
      <h1>Page not found</h1>
      <Link className="ink" href="/gallery">
        Back to photographs →
      </Link>
    </section>
  );
}
