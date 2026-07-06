import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import {
  faqItems,
  faqPageJsonLd,
  stringifyJsonLd,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about MetaParser, the free metadata checker for Open Graph previews, Twitter cards, Google snippets, and pasted HTML.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "MetaParser FAQ",
    description:
      "Common questions about checking link previews, Open Graph tags, Twitter cards, and HTML metadata.",
    url: `${site.url}/faq`,
  },
};

export default function FaqPage() {
  return (
    <Container className="py-14 sm:py-20">
      <script type="application/ld+json">
        {stringifyJsonLd(faqPageJsonLd())}
      </script>

      <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="inline-flex rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand-strong">
            Metadata FAQ
          </span>
          <h1 className="mt-5 max-w-xl font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl">
            Questions and Answers
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            A quick guide to what MetaParser checks, when to use URL or HTML
            mode, and what the preview edits actually change.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/parse">Try the parser</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/about">About the project</Link>
            </Button>
          </div>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {faqItems.map((item) => (
            <article key={item.question} className="py-7">
              <h2 className="font-display text-2xl tracking-tight">
                {item.question}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
}
