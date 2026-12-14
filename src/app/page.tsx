import { Deck } from "./interactive";
import { getAllPhotos } from "@/lib/photos";
import { print } from "./prints";
import Link from "next/link";
export default function Home() {
  const order = [
    "jamor-supporters-before-kickoff",
    "surfs-up",
    "culatra-under-the-trees",
    "eaton-square",
    "rock-in-rio-linkinata",
    "still-playing",
    "culatra-last-light",
    "eaton-square-1970s",
  ];
  const photos = getAllPhotos();
  return (
    <section className="home">
      <div className="intro">
        <h1 aria-label="Tomás Santos">
          Tomás
          <br />
          <span>Santos</span>
        </h1>
        <p>
          I’m a software engineer from Torres Vedras, Portugal. I take
          photographs, play guitar and follow my hometown club,{" "}
          <Link href="/series/jamor">Torreense</Link>.
        </p>
        <Link className="ink" href="/about">
          More about me →
        </Link>
      </div>
      <Deck
        photos={order.flatMap((k) =>
          photos.filter((p) => p.slug === k).map(print),
        )}
      />
    </section>
  );
}
