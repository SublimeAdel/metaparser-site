import Link from "next/link";
import { Container } from "./container";

const LINKS = [
  { label: "Parse", href: "/parse" },
  {
    label: "GitHub",
    href: "https://github.com/SublimeAdel/metaparser",
    external: true,
  },
  {
    label: "npm",
    href: "https://www.npmjs.com/package/@sublimeadel/metaparser",
    external: true,
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-hairline">
      <Container className="grid gap-10 py-16">
        <p className="max-w-[24ch] font-display text-3xl leading-[1.05] tracking-tight text-balance sm:text-4xl">
          See your link before the internet does.
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-4 border-t border-hairline pt-6">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {LINKS.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="clickable transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="clickable transition-colors hover:text-brand"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
          <span className="text-sm text-muted-foreground">
            Free &amp; open source · MIT
          </span>
        </div>
      </Container>
    </footer>
  );
}
