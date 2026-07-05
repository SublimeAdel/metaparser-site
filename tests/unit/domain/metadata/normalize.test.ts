import { describe, expect, it } from "vitest";
import { normalize } from "@/domain/metadata/normalize";
import type { MetadataResult } from "@/domain/metadata/types";

function result(overrides: Partial<MetadataResult> = {}): MetadataResult {
  return {
    og: {},
    twitter: {},
    tags: [],
    missing: [],
    ...overrides,
  };
}

describe("normalize", () => {
  it("prefers the standard title, then og, then twitter", () => {
    expect(
      normalize(result({ title: "std", og: { title: "og" } }), "https://x.com")
        .title,
    ).toBe("std");
    expect(
      normalize(result({ og: { title: "og" } }), "https://x.com").title,
    ).toBe("og");
    expect(
      normalize(result({ twitter: { title: "tw" } }), "https://x.com").title,
    ).toBe("tw");
  });

  it("resolves canonical from og:url, then canonical tag, then requested", () => {
    expect(
      normalize(result({ og: { url: "https://canon.com" } }), "https://req.com")
        .canonicalUrl,
    ).toBe("https://canon.com");

    expect(
      normalize(
        result({ tags: [{ tag: "canonical", value: "https://tag.com" }] }),
        "https://req.com",
      ).canonicalUrl,
    ).toBe("https://tag.com");

    expect(normalize(result(), "https://req.com").canonicalUrl).toBe(
      "https://req.com",
    );
  });

  it("resolves site name from og:site_name then twitter:site", () => {
    expect(
      normalize(result({ og: { site_name: "OG Co" } }), "https://x.com")
        .siteName,
    ).toBe("OG Co");
    expect(
      normalize(result({ twitter: { site: "@x" } }), "https://x.com").siteName,
    ).toBe("@x");
  });

  it("defaults jsonld to an empty array", () => {
    expect(normalize(result(), "https://x.com").jsonld).toEqual([]);
  });

  it("carries the requested url through", () => {
    expect(normalize(result(), "https://req.com").requestedUrl).toBe(
      "https://req.com",
    );
  });
});
