import { describe, expect, it } from "vitest";
import { buildSeoReport } from "@/domain/metadata/seo-rules";
import type { ParsedMetadata } from "@/domain/metadata/types";

function meta(overrides: Partial<ParsedMetadata> = {}): ParsedMetadata {
  return {
    requestedUrl: "https://example.com",
    canonicalUrl: "https://example.com/canonical",
    og: {},
    twitter: {},
    jsonld: [],
    tags: [],
    ...overrides,
  };
}

/** a fully well-tagged page. */
function wellTagged(): ParsedMetadata {
  return meta({
    title: "A perfectly reasonable page title here",
    description:
      "A meta description that comfortably sits inside the fifty to one hundred sixty character sweet spot for search.",
    og: {
      title: "og title",
      description: "og description",
      image: "https://img.png",
    },
    twitter: { card: "summary_large_image" },
  });
}

describe("buildSeoReport", () => {
  it("scores a well-tagged page 100 with no issues", () => {
    const report = buildSeoReport(wellTagged());
    expect(report.score).toBe(100);
    expect(report.issues).toHaveLength(0);
  });

  it("flags a missing title as an error", () => {
    const report = buildSeoReport(meta({ description: "x".repeat(80) }));
    const issue = report.issues.find((i) => i.id === "title-missing");
    expect(issue?.severity).toBe("error");
  });

  it("flags a missing description as an error", () => {
    const report = buildSeoReport(meta({ title: "x".repeat(30) }));
    expect(report.issues.some((i) => i.id === "description-missing")).toBe(
      true,
    );
  });

  it("flags an off-length title", () => {
    const report = buildSeoReport(
      wellTagged() && meta({ ...wellTagged(), title: "short" }),
    );
    expect(report.issues.some((i) => i.id === "title-length")).toBe(true);
  });

  it("deducts score for each issue and never goes below zero", () => {
    const report = buildSeoReport(meta());
    expect(report.score).toBeGreaterThanOrEqual(0);
    expect(report.score).toBeLessThan(100);
  });

  it("flags a missing og:image", () => {
    const report = buildSeoReport(meta({ ...wellTagged(), og: {} }));
    expect(report.issues.some((i) => i.id === "og-image-missing")).toBe(true);
  });
});
