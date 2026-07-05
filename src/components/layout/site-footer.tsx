import Link from "next/link";
import { MetaparserCredit } from "@/components/marketing/metaparser-credit";
import { author, site } from "@/lib/site";
import { Container } from "./container";

const LINKS = [
  { label: "Parse", href: "/parse" },
  { label: "GitHub", href: site.repo, external: true },
  { label: "npm", href: site.npm, external: true },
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
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <MetaparserCredit />
            <span>Free &amp; open source · MIT</span>
          </div>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>
            Built by{" "}
            <a
              href={author.github}
              target="_blank"
              rel="noreferrer"
              className="clickable font-medium text-ink transition-colors hover:text-brand"
            >
              {author.name}
            </a>
          </span>
          <span aria-hidden>·</span>
          <a
            href={author.linkedin}
            target="_blank"
            rel="noreferrer"
            className="clickable transition-colors hover:text-brand"
          >
            LinkedIn
          </a>
        </div>
      </Container>
    </footer>
  );
}
