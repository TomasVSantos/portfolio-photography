import { ArrowUpRight } from "lucide-react";
import { print } from "../prints";
import Link from "next/link";
import { getPhoto } from "@/lib/photos";
import { Resolution } from "../interactive";
import { statSync } from "node:fs";
import { siteConfig as s } from "@/config/site";
export const metadata = {
  title: "Engineering",
  alternates: { canonical: "/engineering/" },
};
export default function Page() {
  const p = getPhoto("berwick-street")!;
  return (
    <section className="note">
      <h1>Engineering</h1>
      <p>
        I went to <Link href="/photos/berwick-street">Berwick Street</Link> for
        an Oasis album cover. Here’s a detail you can barely make out in the
        thumbnail. On the right, above a van, there’s a sign at Sister Ray that
        reads “We Buy Vinyl”.
      </p>
      <h2>One photograph, several sizes</h2>
      <p>
        The original is {p.image.width} pixels wide. Sending all those pixels
        for a thumbnail would mean downloading detail you can’t see.
      </p>
      <p>
        The left crop stays at the smallest size. Move the slider to change the
        file on the right.
      </p>
      <Resolution
        photo={print(p)}
        alt="Detail of the “We Buy Vinyl” sign at Sister Ray on Berwick Street"
        files={p.image.variants.map((v) => ({
          width: v.outputWidth,
          src: v.src,
          bytes: statSync("public" + v.src).size,
        }))}
      />
      <p>
        At build time, Next.js puts the available widths into the HTML. The
        browser chooses a file based on how much space the image occupies and
        the screen’s pixel density. Try moving the slider all the way to the
        right. Your browser may reuse that larger file for the thumbnail once
        it’s in the cache.
      </p>
      <h2>When to rebuild</h2>
      <p>
        There’s a second cost when I add a picture. Sharp has to make{" "}
        {p.image.variants.length} files like these. Changing a caption shouldn’t
        make it do that work again.
      </p>
      <p>
        The build records two things for each photograph, a hash of the original
        file and a signature for the image processing settings. If either
        changes, the old copies are out of date. Otherwise, provided the files
        are still there, the build can reuse them.
      </p>
      <a className="ink" href={s.github}>
        My GitHub{" "}
        <ArrowUpRight
          aria-hidden="true"
          size="1em"
          strokeWidth={1.7}
          style={{ verticalAlign: "-0.15em" }}
        />
      </a>
    </section>
  );
}
