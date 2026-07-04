import { cn } from "@/lib/cn";

/** decorative stack of miniature preview cards — the hero's "this is what you get" motif. */
export function PreviewStack({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative mx-auto w-full max-w-sm select-none", className)}
    >
      {/* google serp card */}
      <div className="relative z-30 rounded-2xl border border-hairline bg-paper p-4 shadow-[0_28px_60px_-40px] shadow-ink/40">
        <div className="mb-2 flex items-center gap-2">
          <span className="size-5 rounded-full bg-brand-tint" />
          <div className="leading-tight">
            <div className="h-2 w-20 rounded-full bg-ink/70" />
            <div className="mt-1 h-1.5 w-28 rounded-full bg-muted-foreground/40" />
          </div>
        </div>
        <p className="font-body text-[15px] font-medium text-[#1a0dab] leading-snug">
          MetaParser — see how your links look everywhere
        </p>
        <div className="mt-1.5 space-y-1">
          <div className="h-1.5 w-full rounded-full bg-muted-foreground/25" />
          <div className="h-1.5 w-4/5 rounded-full bg-muted-foreground/25" />
        </div>
      </div>

      {/* og link card, peeking behind + rotated */}
      <div className="-mt-6 relative z-20 mx-3 rotate-[-3deg] overflow-hidden rounded-2xl border border-hairline bg-paper shadow-[0_28px_60px_-44px] shadow-ink/40">
        <div className="aspect-[1.91/1] bg-gradient-to-br from-brand via-brand-strong to-[oklch(48%_0.14_30)]" />
        <div className="p-3">
          <div className="h-1.5 w-16 rounded-full bg-muted-foreground/40" />
          <div className="mt-2 h-2 w-3/4 rounded-full bg-ink/70" />
          <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted-foreground/25" />
        </div>
      </div>

      {/* twitter card, deepest + rotated the other way */}
      <div className="-mt-5 relative z-10 mx-6 rotate-[2.5deg] overflow-hidden rounded-2xl border border-hairline bg-paper shadow-[0_28px_60px_-46px] shadow-ink/40">
        <div className="flex gap-3 p-3">
          <div className="size-16 shrink-0 rounded-xl bg-gradient-to-br from-paper-3 to-brand-tint" />
          <div className="flex-1 space-y-2 py-1">
            <div className="h-1.5 w-12 rounded-full bg-muted-foreground/40" />
            <div className="h-2 w-4/5 rounded-full bg-ink/70" />
            <div className="h-1.5 w-full rounded-full bg-muted-foreground/25" />
          </div>
        </div>
      </div>
    </div>
  );
}
