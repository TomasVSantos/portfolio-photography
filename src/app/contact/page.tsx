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
        <a href={s.instagram}>Instagram ↗</a>
        <a href={s.github}>GitHub ↗</a>
      </div>
    </section>
  );
}
