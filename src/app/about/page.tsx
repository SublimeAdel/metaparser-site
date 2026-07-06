import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { author, site } from "@/lib/site";
import { aboutPageJsonLd, stringifyJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "MetaParser is a free, open-source metadata preview tool for checking how links look in search results, social cards, and chat apps.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About MetaParser",
    description:
      "A free, open-source workbench for checking link previews before you ship.",
    url: `${site.url}/about`,
  },
};

const PRINCIPLES = [
  {
    title: "Preview first",
    body: "Search snippets and social cards are often the first impression of a page. MetaParser makes that preview visible before the link spreads.",
  },
  {
    title: "No account wall",
    body: "The core job is quick: paste a URL, inspect the metadata, make a local edit, and decide what needs to change on the real page.",
  },
  {
    title: "Built on open source",
    body: "The site runs on the metaparser package, so the parsing engine can also be used in your own tools and workflows.",
  },
] as const;

export default function AboutPage() {
  return (
    <Container className="py-14 sm:py-20">
      <script type="application/ld+json">
        {stringifyJsonLd(aboutPageJsonLd())}
      </script>

      <section className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
        <div>
          <span className="inline-flex rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand-strong">
            About MetaParser
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl text-pretty">
            Link metadata should not be a guessing game.
          </h1>
        </div>
        <div className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          <p>
            MetaParser helps builders, marketers, and indie teams see how a page
            will appear when it is shared. It reads the metadata crawlers care
            about, renders familiar previews, and gives practical feedback
            without making you create an account.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/parse">Parse a URL</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={site.repo} target="_blank" rel="noreferrer">
                View source
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="mt-16 border-y border-hairline py-10 sm:mt-20">
        <div className="grid gap-8 sm:grid-cols-3">
          {PRINCIPLES.map((principle) => (
            <article key={principle.title}>
              <h2 className="font-display text-2xl tracking-tight">
                {principle.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {principle.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="font-display text-3xl tracking-tight">
            What the tool checks
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            MetaParser focuses on the metadata that changes how links look:
            title tags, descriptions, canonical URLs, Open Graph tags, Twitter
            card tags, favicons, and share images.
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl tracking-tight">Author</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Built by{" "}
            <a
              href={author.github}
              target="_blank"
              rel="noreferrer"
              className="clickable font-medium text-ink transition-colors hover:text-brand"
            >
              {author.name}
            </a>{" "}
            as a small, useful surface around the open-source parser.
          </p>
        </div>
      </section>
    </Container>
  );
}
