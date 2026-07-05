import { describe, expect, it } from "vitest";
import { buildPreviews } from "@/domain/metadata/previews";
import type { ParsedMetadata } from "@/domain/metadata/types";

function meta(overrides: Partial<ParsedMetadata> = {}): ParsedMetadata {
  return {
    requestedUrl: "https://example.com",
    canonicalUrl: "https://example.com",
    og: {},
    twitter: {},
    jsonld: [],
    tags: [],
    ...overrides,
  };
}

describe("buildPreviews — google", () => {
  it("keeps the full title (render clamps, not the model)", () => {
    // truncation is a render concern (the card clamps by pixel width);
    // the model keeps the full title.
    const long = "a".repeat(90);
    const { google } = buildPreviews(meta({ title: long }));
    expect(google.title).toBe(long);
  });

  it("falls back to a placeholder description when none exists", () => {
    const { google } = buildPreviews(meta());
    expect(google.description).toMatch(/no description/i);
  });

  it("renders the display url as a breadcrumb", () => {
    const { google } = buildPreviews(
      meta({ canonicalUrl: "https://example.com/a/b" }),
    );
    expect(google.displayUrl).toBe("example.com › a › b");
  });
});

describe("buildPreviews — og", () => {
  it("prefers og:image, falls back to twitter:image", () => {
    expect(
      buildPreviews(meta({ twitter: { image: "https://t.png" } })).og.image,
    ).toBe("https://t.png");
    expect(
      buildPreviews(
        meta({
          og: { image: "https://o.png" },
          twitter: { image: "https://t.png" },
        }),
      ).og.image,
    ).toBe("https://o.png");
  });

  it("uppercases the domain", () => {
    expect(buildPreviews(meta()).og.domain).toBe("EXAMPLE.COM");
  });
});

describe("buildPreviews — twitter card type", () => {
  it("honors an explicit summary_large_image", () => {
    expect(
      buildPreviews(meta({ twitter: { card: "summary_large_image" } })).twitter
        .card,
    ).toBe("summary_large_image");
  });

  it("honors an explicit summary", () => {
    expect(
      buildPreviews(meta({ twitter: { card: "summary" } })).twitter.card,
    ).toBe("summary");
  });

  it("defaults to large image when an image is present", () => {
    expect(
      buildPreviews(meta({ og: { image: "https://o.png" } })).twitter.card,
    ).toBe("summary_large_image");
  });

  it("defaults to summary with no image", () => {
    expect(buildPreviews(meta()).twitter.card).toBe("summary");
  });
});
