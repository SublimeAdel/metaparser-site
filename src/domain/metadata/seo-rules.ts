import type { ParsedMetadata, SeoIssue, SeoReport, SeoSeverity } from "./types";

interface Rule {
  id: string;
  severity: SeoSeverity;
  title: string;
  detail: string;
  /** returns true when the rule is violated. */
  failsFor: (meta: ParsedMetadata) => boolean;
}

const TITLE_MIN = 15;
const TITLE_MAX = 60;
const DESC_MIN = 50;
const DESC_MAX = 160;

const RULES: Rule[] = [
  {
    id: "title-missing",
    severity: "error",
    title: "Missing page title",
    detail: "Search engines show the <title> as the clickable headline.",
    failsFor: (m) => !m.title,
  },
  {
    id: "title-length",
    severity: "warning",
    title: "Title length is off",
    detail: `Aim for ${TITLE_MIN}–${TITLE_MAX} characters so it isn't truncated.`,
    failsFor: (m) =>
      !!m.title && (m.title.length < TITLE_MIN || m.title.length > TITLE_MAX),
  },
  {
    id: "description-missing",
    severity: "error",
    title: "Missing meta description",
    detail: "Without it, Google invents a snippet from the page body.",
    failsFor: (m) => !m.description,
  },
  {
    id: "description-length",
    severity: "warning",
    title: "Description length is off",
    detail: `Keep it between ${DESC_MIN} and ${DESC_MAX} characters.`,
    failsFor: (m) =>
      !!m.description &&
      (m.description.length < DESC_MIN || m.description.length > DESC_MAX),
  },
  {
    id: "og-title-missing",
    severity: "warning",
    title: "Missing og:title",
    detail: "Link shares fall back to the page title, which is often clipped.",
    failsFor: (m) => !m.og.title,
  },
  {
    id: "og-image-missing",
    severity: "warning",
    title: "Missing og:image",
    detail: "Shares without an image get a fraction of the engagement.",
    failsFor: (m) => !m.og.image,
  },
  {
    id: "og-description-missing",
    severity: "info",
    title: "Missing og:description",
    detail: "Add one to control the copy shown under shared links.",
    failsFor: (m) => !m.og.description,
  },
  {
    id: "twitter-card-missing",
    severity: "info",
    title: "Missing twitter:card",
    detail: "Set summary_large_image for the richest card on X.",
    failsFor: (m) => !m.twitter.card,
  },
  {
    id: "canonical-missing",
    severity: "info",
    title: "No canonical url",
    detail: "Helps search engines dedupe when a page has multiple urls.",
    failsFor: (m) => !m.canonicalUrl || m.canonicalUrl === m.requestedUrl,
  },
];

const SEVERITY_PENALTY: Record<SeoSeverity, number> = {
  error: 22,
  warning: 10,
  info: 4,
};

export function buildSeoReport(meta: ParsedMetadata): SeoReport {
  const issues: SeoIssue[] = RULES.filter((rule) => rule.failsFor(meta)).map(
    ({ id, severity, title, detail }) => ({ id, severity, title, detail }),
  );

  const penalty = issues.reduce(
    (sum, issue) => sum + SEVERITY_PENALTY[issue.severity],
    0,
  );
  const score = Math.max(0, 100 - penalty);

  return { score, issues };
}
