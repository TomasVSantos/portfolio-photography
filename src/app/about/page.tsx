import Link from "next/link";
import { siteConfig as s } from "@/config/site";
export const metadata = {
  title: "About me",
  alternates: { canonical: "/about/" },
};
export default function Page() {
  return (
    <section className="note">
      <h1>About me</h1>
      <p>I’m Tomás Santos, a software engineer from Torres Vedras, Portugal.</p>
      <p>
        I started taking photos to remember the small details of places I’d
        been. I’m still finding my way with a camera. Sometimes I know exactly
        what I’m looking for. In London it was{" "}
        <Link href="/photos/berwick-street">Berwick Street</Link>, the street on
        the cover of Oasis’s <em>(What’s the Story) Morning Glory?</em>
      </p>
      <p>
        I went to London largely to see{" "}
        <Link href="/photos/under-the-lights">Masayoshi Takanaka</Link>. I play
        guitar myself, and I’ve started taking my camera to{" "}
        <Link href="/series/rock-in-rio-lisboa">concerts</Link>.
      </p>
      <p>
        When Torreense won their first Portuguese Cup, I photographed the
        celebrations in{" "}
        <Link href="/photos/jamor-victory-in-torres-vedras">
          the streets of Torres Vedras
        </Link>
        .
      </p>
      <div className="links">
        <Link href="/engineering">Engineering →</Link>
        <a href={"mailto:" + s.email}>{s.email}</a>
      </div>
    </section>
  );
}
