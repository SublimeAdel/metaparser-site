import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import type {
  SeoReport as SeoReportModel,
  SeoSeverity,
} from "@/domain/metadata";
import { cn } from "@/lib/cn";

const SEVERITY_META: Record<
  SeoSeverity,
  { icon: typeof Info; className: string; label: string }
> = {
  error: { icon: XCircle, className: "text-destructive", label: "Error" },
  warning: {
    icon: AlertTriangle,
    className: "text-[oklch(65%_0.15_70)]",
    label: "Warning",
  },
  info: { icon: Info, className: "text-muted-foreground", label: "Tip" },
};

function scoreTone(score: number): string {
  if (score >= 80) return "text-[oklch(58%_0.15_150)]";
  if (score >= 50) return "text-[oklch(65%_0.15_70)]";
  return "text-destructive";
}

export function SeoReport({ report }: { report: SeoReportModel }) {
  return (
    <div className="grid gap-6">
      <div className="flex items-center gap-4 rounded-2xl border border-hairline bg-paper-2 p-5">
        <div className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-hairline bg-paper">
          <span
            className={cn("font-display text-2xl", scoreTone(report.score))}
          >
            {report.score}
          </span>
        </div>
        <div>
          <div className="font-display text-lg tracking-tight">SEO health</div>
          <p className="text-sm text-muted-foreground">
            {report.issues.length === 0
              ? "No issues found — every recommended tag is present."
              : `${report.issues.length} thing${report.issues.length > 1 ? "s" : ""} worth improving.`}
          </p>
        </div>
      </div>

      {report.issues.length === 0 ? (
        <div className="flex items-center gap-3 rounded-2xl border border-hairline p-5 text-sm">
          <CheckCircle2 className="size-5 text-[oklch(58%_0.15_150)]" />
          This page is well tagged.
        </div>
      ) : (
        <ul className="grid gap-3">
          {report.issues.map((issue) => {
            const meta = SEVERITY_META[issue.severity];
            const Icon = meta.icon;
            return (
              <li
                key={issue.id}
                className="flex gap-3 rounded-2xl border border-hairline p-4"
              >
                <Icon
                  className={cn("mt-0.5 size-5 shrink-0", meta.className)}
                />
                <div>
                  <div className="font-medium text-ink">{issue.title}</div>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {issue.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
