"use client";
import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { Picture, type print } from "./prints";
type Print = ReturnType<typeof print>;
type Entry = Omit<Print, "src" | "srcSet" | "width" | "height">;
function matches(p: Entry, q: string) {
  return [p.title, p.location, p.date, p.category, p.series, p.alt, ...p.tags]
    .join(" ")
    .toLowerCase()
    .includes(q.trim().toLowerCase());
}
function query(q: string) {
  return q ? "?q=" + encodeURIComponent(q) : "";
}
function globalPath(q: string) {
  return "?view=all" + (q ? "&q=" + encodeURIComponent(q) : "");
}
export function Archive({
  photos,
  series = false,
}: {
  photos: Print[];
  series?: boolean;
}) {
  const [q, set] = useState("");
  useLayoutEffect(() => {
    if (!series) set(new URLSearchParams(location.search).get("q") || "");
  }, [series]);
  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ block: "center" });
  }, [q]);
  const items = photos.filter((p) => matches(p, q));
  return (
    <>
      {!series && (
        <input
          type="search"
          aria-label="Search photographs"
          placeholder="Search by place, year or subject"
          value={q}
          onChange={(e) => {
            const value = e.target.value;
            set(value);
            history.replaceState(null, "", location.pathname + query(value));
          }}
        />
      )}
      <div className={series ? "sequence" : "grid"}>
        {items.map((p, i) => (
          <Link
            id={p.slug}
            href={"/photos/" + p.slug + (series ? "" : globalPath(q))}
            key={p.slug}
          >
            <Picture
              p={p}
              sizes={series ? "(max-width:700px) 89vw, 44vw" : undefined}
            />
            <span>
              {series && <small>{String(i + 1).padStart(2, "0")}　</small>}
              {p.title}
            </span>
            {!series && (
              <small>
                {p.series} · {p.date.slice(0, 4)}
              </small>
            )}
          </Link>
        ))}
      </div>
      {!items.length && <p role="status">No photographs found.</p>}
    </>
  );
}
export function Reader({
  photo,
  index,
  group,
  children,
}: {
  photo: Print;
  index: Entry[];
  group: { slug: string; name: string; order: string[] };
  children: React.ReactNode;
}) {
  const [archive, set] = useState<string | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const params = new URLSearchParams(location.search);
    set(params.get("view") === "all" ? params.get("q") || "" : null);
  }, [photo.slug]);
  const all = archive !== null;
  const list = all
    ? index.filter((p) => matches(p, archive))
    : group.order.map((k) => index.find((p) => p.slug === k)!);
  const i = list.findIndex((p) => p.slug === photo.slug);
  const prev = list[i - 1],
    next = i >= 0 ? list[i + 1] : null;
  const back =
    (all ? "/gallery/" + query(archive) : "/series/" + group.slug + "/") +
    "#" +
    photo.slug;
  const suffix = all ? globalPath(archive) : "";
  return (
    <>
      <div className="reading">
        <Link href={back}>
          ← {all ? (archive ? "Search results" : "Photographs") : group.name}
        </Link>
        {i >= 0 && (
          <small>
            {i + 1} / {list.length}
          </small>
        )}
      </div>
      <button
        className="enlarge"
        aria-label={"Enlarge " + photo.title + ". " + photo.alt}
        onClick={() => modal.current?.showModal()}
      >
        <Picture eager p={photo} sizes="(max-width:700px) 90vw, 55vw" />
        <span>Enlarge ＋</span>
      </button>
      <dialog
        ref={modal}
        aria-label={photo.title}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <button onClick={() => modal.current?.close()}>Close ×</button>
        <Picture p={photo} sizes="100vw" />
      </dialog>
      <article>
        {children}
        <div className="steps">
          {prev && (
            <Link href={"/photos/" + prev.slug + suffix}>← {prev.title}</Link>
          )}
          {next ? (
            <Link href={"/photos/" + next.slug + suffix}>{next.title} →</Link>
          ) : (
            <Link href={all ? back : "/series"}>
              {all ? "Return to archive" : "All series"} →
            </Link>
          )}
        </div>
      </article>
    </>
  );
}
