import Link from "next/link";
import { cn } from "@/lib/cn";

/** brand mark: angle-bracket glyph nodding to markup + the name in serif. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "clickable group inline-flex items-center gap-2 font-display text-lg tracking-tight text-ink",
        className,
      )}
    >
      <span
        aria-hidden
        className="grid size-7 place-items-center rounded-lg bg-brand font-body text-[13px] font-bold text-on-brand transition-transform duration-300 group-hover:-rotate-6"
      >
        {"</>"}
      </span>
      <span className="font-semibold">
        Meta<span className="text-brand">Parser</span>
      </span>
    </Link>
  );
}
