"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/container";
import { UrlForm } from "@/components/parse/url-form";
import { gsap, useGSAP } from "@/lib/gsap";
import { MetaparserCredit } from "./metaparser-credit";
import { PreviewStack } from "./preview-stack";

const SAMPLES = ["stripe.com", "vercel.com", "github.com", "nytimes.com"];

export function Hero() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from("[data-hero-reveal]", {
        y: 18,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
      });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      className="relative overflow-hidden pt-16 pb-8 sm:pt-24"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-xl">
          <span
            data-hero-reveal
            className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand-strong"
          >
            <span className="size-1.5 rounded-full bg-brand" />
            Free &amp; open source
          </span>
          <h1
            data-hero-reveal
            className="mt-5 font-display text-5xl leading-[1.02] tracking-tight text-balance wrap-anywhere sm:text-6xl"
          >
            See how your link looks{" "}
            <span className="text-brand">everywhere</span>.
          </h1>
          <p
            data-hero-reveal
            className="mt-5 text-lg leading-relaxed text-muted-foreground"
          >
            Paste a URL. Instantly preview its metadata exactly as it appears on
            Google, Facebook, LinkedIn, Slack, and X — then edit it live to see
            what a change would do.
          </p>
          <div data-hero-reveal className="mt-8">
            <UrlForm autoFocus pasteToParse />
          </div>
          <div
            data-hero-reveal
            className="mt-4 flex flex-wrap items-center gap-2 px-2 text-sm text-muted-foreground"
          >
            <span>Try</span>
            {SAMPLES.map((sample) => (
              <a
                key={sample}
                href={`/parse?url=${encodeURIComponent(`https://${sample}`)}`}
                className="clickable rounded-full border border-hairline px-2.5 py-0.5 transition-colors hover:border-brand/50 hover:text-brand"
              >
                {sample}
              </a>
            ))}
          </div>
        </div>

        <div data-hero-reveal className="lg:justify-self-end">
          <PreviewStack />
          <div className="mt-5 text-right text-xs">
            <MetaparserCredit label="Built on metaparser" />
          </div>
        </div>
      </Container>
    </section>
  );
}
