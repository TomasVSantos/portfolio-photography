import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Clock, Nav } from "./interactive";
import { siteConfig as s } from "@/config/site";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource-variable/dm-sans/wght.css";
import "./globals.css";
export const metadata = {
  metadataBase: new URL(s.url),
  title: { default: s.name, template: "%s | Tomás Santos" },
  description:
    "Tomás Santos, a software engineer from Torres Vedras, Portugal. Personal photographs and notes on engineering.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <Link className="sun" aria-label="Tomás Santos home" href="/" />
          <Nav />
        </header>
        <main id="main">{children}</main>
        <footer>
          <div>
            {[
              ["Email", "mailto:" + s.email],
              ["GitHub", s.github],
              ["Instagram", s.instagram],
            ].map(([label, url]) => (
              <a href={url} key={label}>
                {label}{" "}
                <ArrowUpRight
                  aria-hidden="true"
                  size="1em"
                  strokeWidth={1.7}
                  style={{ verticalAlign: "-0.15em" }}
                />
              </a>
            ))}
          </div>
          <Clock />
        </footer>
      </body>
    </html>
  );
}
