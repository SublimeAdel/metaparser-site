import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

interface CreditProps {
  label?: string;
  className?: string;
}

/** subtle "built on the metaparser package" credit, linking to the repo. */
export function MetaparserCredit({
  label = "Powered by metaparser",
  className,
}: CreditProps) {
  return (
    <a
      href={site.repo}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "clickable group inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-brand",
        className,
      )}
    >
      {label}
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-x-0.5"
      >
        &rarr;
      </span>
    </a>
  );
}
