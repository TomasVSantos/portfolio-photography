"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { slugify } from "@/lib/slugs";
import { Picture, type print } from "./prints";
type Print = ReturnType<typeof print>;
export function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const tick = () =>
      set(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Europe/Lisbon",
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <span>
      Torres Vedras, PT <time>{time}</time>
    </span>
  );
}
export function Nav() {
  const path = usePathname().split("/")[1];
  return (
    <nav>
      {[
        ["", "Home"],
        ["gallery", "Photographs"],
        ["engineering", "Engineering"],
        ["about", "About"],
      ].map(([k, label]) => (
        <Link
          aria-current={
            path === k ||
            (k === "gallery" && ["photos", "series", "gear"].includes(path))
              ? "page"
              : undefined
          }
          href={"/" + k}
          key={label}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
export function Deck({ photos }: { photos: Print[] }) {
  const [i, set] = useState(0),
    start = useRef(0),
    n = photos.length;
  function move(d: number) {
    set((x) => (x + n + d) % n);
  }
  const p = photos[i];
  return (
    <div
      className="deck"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div
        className="stack"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
        }}
      >
        {[2, 1, 0].map((offset) => {
          const photo =
            photos[(i + (offset === 1 ? -1 : offset === 2 ? 1 : 0) + n) % n];
          const img = (
            <Picture p={photo} eager sizes="(max-width:700px) 55vw, 32vw" />
          );
          return offset ? (
            <div key={offset} className={"print layer" + offset}>
              <div aria-hidden="true">{img}</div>
              <button
                aria-label={"Show " + photo.title}
                onClick={() => move(offset === 1 ? -1 : 1)}
              />
            </div>
          ) : (
            <Link
              key={0}
              className="print layer0"
              href={"/photos/" + photo.slug}
            >
              {img}
            </Link>
          );
        })}
      </div>
      <div className="controls">
        <button aria-label="Previous photograph" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <div aria-live="polite">
          <Link href={"/photos/" + p.slug}>{p.title}</Link>
          <Link className="collection" href={"/series/" + slugify(p.series)}>
            {p.series} →
          </Link>
        </div>
        <button aria-label="Next photograph" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
export function Resolution({
  photo,
  files,
  alt,
}: {
  photo: Print;
  files: { src: string; width: number; bytes: number }[];
  alt: string;
}) {
  const [index, select] = useState(Math.floor(files.length / 2));
  const file = files[index];
  const [chosen, report] = useState<typeof file>();
  const sample = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const img = sample.current?.querySelector("img");
    if (!img) return;
    const read = () =>
      report(
        files.find(
          (f) => img.currentSrc === new URL(f.src, location.href).href,
        ),
      );
    img.addEventListener("load", read);
    read();
    return () => img.removeEventListener("load", read);
  }, [files]);
  return (
    <figure className="resolution">
      <div className="pair">
        {[files[0], file].map((f, i) => (
          <div key={i}>
            <div className="crop">
              {/* eslint-disable-next-line @next/next/no-img-element -- Compare the exact encoded files. */}
              <img src={f.src} alt={alt} />
            </div>
            <a href={f.src} target="_blank" rel="noreferrer">
              {f.width} px · {Math.round(f.bytes / 1000)} KB{" "}
              <ArrowUpRight
                aria-hidden="true"
                size="1em"
                strokeWidth={1.7}
                style={{ verticalAlign: "-0.15em" }}
              />
            </a>
          </div>
        ))}
      </div>
      <input
        aria-label="Photograph resolution"
        aria-valuetext={file.width + " pixels"}
        type="range"
        min="0"
        max={files.length - 1}
        value={index}
        onChange={(event) => select(Number(event.target.value))}
      />
      <figcaption aria-live="polite">
        {index === 0 ? (
          "Both frames show the same file."
        ) : (
          <>
            The file on the right is {(file.bytes / files[0].bytes).toFixed(1)}{" "}
            times the size of the one on the left.
          </>
        )}
      </figcaption>
      <div className="sample" ref={sample}>
        <Picture p={photo} eager />
        <div>
          <Link className="ink" href="/gallery/?q=Berwick">
            Berwick Street in the archive →
          </Link>
          {chosen && (
            <p>
              This thumbnail uses the same size rules as the archive. Your
              browser chose the {chosen.width} px file (
              {Math.round(chosen.bytes / 1000)} KB).
            </p>
          )}
        </div>
      </div>
    </figure>
  );
}
