import Link from "next/link";
import { MetaparserCredit } from "@/components/marketing/metaparser-credit";
import { author, site } from "@/lib/site";
import { Container } from "./container";

const LINKS = [
  { label: "Parse", href: "/parse" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "GitHub", href: site.repo, external: true },
  { label: "npm", href: site.npm, external: true },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-hairline bg-paper-2">
      {/* warm accent rise — grounds the giant wordmark without a hard color block */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-brand-tint to-transparent"
      />

      <Container className="relative grid gap-8 pt-16">
        {/* link row — one clean spread line above the closing statement */}
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink">
          {LINKS.map((link) =>
            "external" in link && link.external ? (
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

        {/* Ft5 closing statement */}
        <p className="max-w-[28ch] font-display text-3xl leading-[1.05] tracking-tight text-balance sm:text-4xl">
          See your link before the internet does.
        </p>

        {/* meta close — flanks the wordmark, Clubhouse-style */}
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-hairline pt-6 text-sm text-muted-foreground">
          <MetaparserCredit />
          <span>Free &amp; open source · MIT</span>
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:ml-auto">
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
          </span>
        </div>
      </Container>

      {/* giant wordmark anchor — full word, grounded on the baseline, sized to the
          footer width via cqw so it spans edge-to-edge at every breakpoint. */}
      <div aria-hidden className="relative mt-10 select-none @container">
        <span className="text-center block px-5 pb-4 font-display font-medium leading-[0.82] tracking-[-0.03em] text-6xl sm:text-[11cqw] text-ink sm:px-8">
          Meta<span className="text-brand">Parser</span>
        </span>
      </div>
    </footer>
  );
}
