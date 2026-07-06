import { cn } from "@/lib/cn";


type ShowTone = "google" | "og" | "twitter" | "report";

const bar = "rounded-full";

function GooglePreview() {
  return (
    <div className="w-full p-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="size-5 rounded-full bg-brand-tint" />
        <div className="leading-tight">
          <div className={cn("h-2 w-20 bg-ink/70", bar)} />
          <div className={cn("mt-1 h-1.5 w-24 bg-muted-foreground/40", bar)} />
        </div>
      </div>
      <p className="font-body text-[15px] font-medium text-[#1a0dab] leading-snug">
        MetaParser — see how your links look everywhere
      </p>
      <div className="mt-1.5 space-y-1">
        <div className={cn("h-1.5 w-full bg-muted-foreground/25", bar)} />
        <div className={cn("h-1.5 w-4/5 bg-muted-foreground/25", bar)} />
      </div>
    </div>
  );
}

function OgPreview() {
  return (
    <div className="w-full overflow-hidden">
      <div className="aspect-[1.91/1] bg-linear-to-br from-brand via-brand-strong to-[oklch(48%_0.14_30)]" />
      <div className="p-3">
        <div className={cn("h-1.5 w-16 bg-muted-foreground/40", bar)} />
        <div className={cn("mt-2 h-2 w-3/4 bg-ink/70", bar)} />
        <div
          className={cn("mt-1.5 h-1.5 w-full bg-muted-foreground/25", bar)}
        />
      </div>
    </div>
  );
}

function TwitterPreview() {
  return (
    <div className="w-full overflow-hidden">
      <div className="relative aspect-[1.91/1] bg-linear-to-br from-ink via-[oklch(30%_0.06_280)] to-brand-strong">
        <span className="absolute bottom-2.5 left-2.5 h-4 w-2/3 rounded bg-black/55" />
      </div>
    </div>
  );
}

function ReportPreview() {
  const rows = [
    { w: "w-4/5", ok: true },
    { w: "w-3/5", ok: true },
    { w: "w-2/3", ok: false },
    { w: "w-3/4", ok: true },
  ];
  return (
    <div className="w-full p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className={cn("h-2 w-16 bg-ink/70", bar)} />
        <span className="rounded-md bg-[oklch(62%_0.15_150)]/12 px-1.5 py-0.5 font-body text-xs font-semibold text-[oklch(46%_0.15_150)]">
          92
        </span>
      </div>
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.w} className="flex items-center gap-2">
            <span
              className={cn(
                "size-2 shrink-0 rounded-full",
                row.ok ? "bg-[oklch(62%_0.15_150)]" : "bg-[oklch(72%_0.16_70)]",
              )}
            />
            <div className={cn("h-1.5 bg-muted-foreground/25", row.w, bar)} />
          </div>
        ))}
      </div>
    </div>
  );
}

const PREVIEW: Record<ShowTone, () => React.ReactElement> = {
  google: GooglePreview,
  og: OgPreview,
  twitter: TwitterPreview,
  report: ReportPreview,
};

export function ShowPreview({ tone }: { tone: ShowTone }) {
  const Body = PREVIEW[tone];
  return <Body />;
}

export type { ShowTone };
