"use client";

import { Check, Info, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/cn";

type Tone = "error" | "success" | "info";

const TONE = {
  error: { bar: "bg-brand", icon: X, ring: "text-brand-strong" },
  success: {
    bar: "bg-[oklch(62%_0.15_150)]",
    icon: Check,
    ring: "text-[oklch(52%_0.15_150)]",
  },
  info: { bar: "bg-ink", icon: Info, ring: "text-ink" },
} as const;

/** branded toast card: white paper, left accent bar, serif title — matches the site's card language. */
function ToastCard({
  tone,
  title,
  description,
  onClose,
}: {
  tone: Tone;
  title: string;
  description?: string;
  onClose: () => void;
}) {
  const { bar, icon: Icon, ring } = TONE[tone];
  return (
    <div className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-hairline bg-paper py-4 pr-4 pl-6 shadow-[0_20px_50px_-24px] shadow-ink/35">
      <span className={cn("absolute inset-y-0 left-0 w-1.5", bar)} />
      <div className="flex items-start gap-3">
        <Icon className={cn("mt-0.5 size-4 shrink-0", ring)} />
        <div className="min-w-0 flex-1">
          <p className="font-display text-[15px] leading-snug tracking-tight text-ink">
            {title}
          </p>
          {description && (
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="clickable -mr-1 -mt-1 shrink-0 rounded-full p-1 text-muted-foreground transition-colors hover:bg-paper-2 hover:text-ink"
        >
          <X className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

function show(tone: Tone, title: string, description?: string) {
  return toast.custom(
    (id) => (
      <ToastCard
        tone={tone}
        title={title}
        description={description}
        onClose={() => toast.dismiss(id)}
      />
    ),
    { duration: tone === "error" ? 5000 : 3500 },
  );
}

export const notify = {
  error: (title: string, description?: string) =>
    show("error", title, description),
  success: (title: string, description?: string) =>
    show("success", title, description),
  info: (title: string, description?: string) =>
    show("info", title, description),
};
