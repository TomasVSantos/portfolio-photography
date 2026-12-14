import Link from "next/link";
export const metadata = {
  title: "Camera bag",
  alternates: { canonical: "/gear/" },
};
export default function Page() {
  return (
    <section className="note compact">
      <h1>Camera bag</h1>
      <p>Sony α7C with a Sony FE 28–60mm f/4–5.6 lens.</p>
      <p>
        The iPhone 17 Pro is the camera that started it all for me. I used it
        for <Link href="/photos/culatra-last-light">Last Light</Link> on
        Culatra.
      </p>
      <Link href="/gallery">← Photographs</Link>
    </section>
  );
}
