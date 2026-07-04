import { Container } from "@/components/layout/container";
import { cn } from "@/lib/cn";

const FEATURES = [
  {
    title: "Google search result",
    body: "The exact SERP layout — favicon, breadcrumb, blue title, snippet — with real truncation.",
    tone: "google",
  },
  {
    title: "Link share card",
    body: "How it looks pasted into Facebook, LinkedIn, Slack, and Discord, image and all.",
    tone: "og",
  },
  {
    title: "X / Twitter card",
    body: "Summary and large-image variants, resolved from your twitter: tags with sane fallbacks.",
    tone: "twitter",
  },
  {
    title: "Raw tags + SEO report",
    body: "Every meta tag we found, plus what's missing and why it matters, scored honestly.",
    tone: "report",
  },
] as const;

const TONE_RING: Record<string, string> = {
  google: "before:bg-[#1a0dab]",
  og: "before:bg-brand",
  twitter: "before:bg-ink",
  report: "before:bg-[oklch(62%_0.15_150)]",
};

export function WhatWeShow() {
  return (
    <section className="bg-paper-2 py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl tracking-tight text-balance sm:text-4xl">
            Everything a crawler sees, nothing you don't need.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            One parse, four honest previews. No accounts, no upsell, no
            guessing.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className={cn(
                "relative overflow-hidden rounded-2xl border border-hairline bg-paper p-6 pl-8 transition-transform duration-300 hover:-translate-y-0.5",
                "before:absolute before:inset-y-0 before:left-0 before:w-1.5",
                TONE_RING[feature.tone],
              )}
            >
              <h3 className="font-display text-xl tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
