"use client";

import { useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";
import { ShowPreview, type ShowTone } from "./show-previews";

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
] as const satisfies ReadonlyArray<{
  title: string;
  body: string;
  tone: ShowTone;
}>;

const TONE_RING: Record<ShowTone, string> = {
  google: "before:bg-[#1a0dab]",
  og: "before:bg-brand",
  twitter: "before:bg-ink",
  report: "before:bg-[oklch(62%_0.15_150)]",
};

export function WhatWeShow() {
  const scope = useRef<HTMLDivElement>(null);
  const follower = useRef<HTMLDivElement>(null);
  const [activeTone, setActiveTone] = useState<ShowTone>("google");
  // follower geometry + tweens live outside render.
  const motion = useRef<{
    track: (x: number, y: number) => void;
    show: () => void;
    hide: () => void;
    swap: (next: ShowTone) => void;
    enabled: boolean;
  } | null>(null);
  // per-card lift tweens, keyed by tone.
  const lifts = useRef<Map<ShowTone, (v: number) => void>>(new Map());

  useGSAP(
    (_ctx, contextSafe) => {
      const el = follower.current;
      if (!el || !contextSafe) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          hover: "(hover: hover)",
        },
        (ctx) => {
          const ok = ctx.conditions?.motion && ctx.conditions?.hover;
          if (!ok) return;

          gsap.set(el, {
            xPercent: -50,
            yPercent: -50,
            autoAlpha: 0,
            scale: 0.96,
          });

          // smooth lag-follow 
          const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power2" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power2" });

          let visible = false;
          let px = 0;
          let py = 0;
          const track = (x: number, y: number) => {
            px = x;
            py = y;
            if (visible) {
              xTo(x);
              yTo(y);
            }
          };
          const show = contextSafe(() => {
            if (visible) return;
            visible = true;
            // snap to the current pointer first so it fades in place, never flies in.
            gsap.set(el, { x: px, y: py });
            gsap.to(el, {
              autoAlpha: 1,
              scale: 1,
              duration: 0.3,
              ease: "power2.out",
            });
          });
          const hide = contextSafe(() => {
            if (!visible) return;
            visible = false;
            gsap.to(el, {
              autoAlpha: 0,
              scale: 0.96,
              duration: 0.25,
              ease: "power2.out",
            });
          });
          // crossfade the inner visual when moving between cards.
          const swap = contextSafe((next: ShowTone) => {
            const card = el.querySelector("[data-show-card]");
            gsap
              .timeline()
              .to(card, {
                autoAlpha: 0,
                duration: 0.14,
                ease: "power1.in",
              })
              .add(() => setActiveTone(next))
              .to(card, {
                autoAlpha: 1,
                duration: 0.22,
                ease: "power2.out",
              });
          });

          // per-card lift
          const cards = gsap.utils.toArray<HTMLElement>("[data-feature-card]");
          for (const card of cards) {
            const tone = card.dataset.tone as ShowTone;
            const yTween = gsap.quickTo(card, "y", {
              duration: 0.5,
              ease: "power2.out",
            });
            lifts.current.set(tone, yTween);
          }

          motion.current = {
            track,
            show,
            hide,
            swap,
            enabled: true,
          };

          return () => {
            lifts.current.clear();
            motion.current = null;
          };
        },
      );

      return () => mm.revert();
    },
    { scope },
  );

  const onSectionMove = (e: React.MouseEvent) => {
    const m = motion.current;
    if (!m?.enabled) return;
    const rect = scope.current?.getBoundingClientRect();
    if (!rect) return;
    m.track(e.clientX - rect.left, e.clientY - rect.top);
  };

  const onCardEnter = (tone: ShowTone) => {
    const m = motion.current;
    if (!m?.enabled) return;
    if (tone !== activeTone) m.swap(tone);
    m.show();
    lifts.current.get(tone)?.(-6);
  };

  const onCardLeave = (tone: ShowTone) => {
    lifts.current.get(tone)?.(0);
  };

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
        {/* biome-ignore lint/a11y/noStaticElementInteractions: decorative pointer-follow only; cards remain the semantic content */}
        <div
          ref={scope}
          className="relative mt-12"
          onMouseMove={onSectionMove}
          onMouseLeave={() => motion.current?.hide()}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <article
                key={feature.title}
                data-feature-card
                data-tone={feature.tone}
                onMouseEnter={() => onCardEnter(feature.tone)}
                onMouseLeave={() => onCardLeave(feature.tone)}
                className={cn(
                  "group relative cursor-pointer overflow-hidden rounded-2xl border border-hairline bg-paper p-6 pl-8 transition-shadow duration-300 ease-out will-change-transform",
                  "hover:shadow-[0_24px_50px_-32px] hover:shadow-ink/45",
                  "before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:transition-[width] before:duration-300 group-hover:before:w-2",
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

          {/* cursor-following preview — desktop + motion only */}
          <div
            ref={follower}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-40 w-64 select-none opacity-0"
          >
            <div
              data-show-card
              className="overflow-hidden rounded-2xl border border-hairline bg-paper shadow-[0_30px_70px_-30px] shadow-ink/50"
            >
              <ShowPreview tone={activeTone} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
