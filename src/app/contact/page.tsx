import { ArrowUpRight } from "lucide-react";
import { siteConfig as s } from "@/config/site";
export const metadata = {
  title: "Get in touch",
  alternates: { canonical: "/contact/" },
};
export default function Page() {
  return (
    <section className="note compact">
      <h1>Get in touch</h1>
      <p>
        <a href={"mailto:" + s.email}>{s.email}</a>
      </p>
      <div className="links">
        <a href={s.instagram}>
          Instagram{" "}
          <ArrowUpRight
            aria-hidden="true"
            size="1em"
            strokeWidth={1.7}
            style={{ verticalAlign: "-0.15em" }}
          />
        </a>
        <a href={s.github}>
          GitHub{" "}
          <ArrowUpRight
            aria-hidden="true"
            size="1em"
            strokeWidth={1.7}
            style={{ verticalAlign: "-0.15em" }}
          />
        </a>
      </div>
    </section>
  );
}
