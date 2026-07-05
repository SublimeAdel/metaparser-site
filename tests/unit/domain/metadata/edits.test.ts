import { describe, expect, it } from "vitest";
import {
  applyEdits,
  hasEdits,
  type MetadataEdits,
  setSimpleField,
  setTag,
  tagValue,
} from "@/domain/metadata/edits";
import type { ParsedMetadata } from "@/domain/metadata/types";

function meta(overrides: Partial<ParsedMetadata> = {}): ParsedMetadata {
  return {
    requestedUrl: "https://example.com",
    canonicalUrl: "https://example.com",
    title: "Original title",
    description: "Original description",
    og: { title: "og title", image: "https://og.png" },
    twitter: { title: "tw title", card: "summary" },
    jsonld: [],
    tags: [],
    ...overrides,
  };
}

describe("hasEdits", () => {
  it("is false for an empty overlay, true once a tag is set", () => {
    expect(hasEdits({})).toBe(false);
    expect(hasEdits({ title: "x" })).toBe(true);
  });
});

describe("tagValue", () => {
  it("returns the edit when present, else the parsed value", () => {
    const base = meta();
    expect(tagValue(base, {}, "title")).toBe("Original title");
    expect(tagValue(base, { title: "edited" }, "title")).toBe("edited");
    expect(tagValue(base, {}, "og:image")).toBe("https://og.png");
    expect(tagValue(base, {}, "twitter:missing")).toBe("");
  });
});

describe("setSimpleField", () => {
  it("fans a title edit out to title, og:title, twitter:title", () => {
    const edits = setSimpleField({}, "title", "New");
    expect(edits.title).toBe("New");
    expect(edits["og:title"]).toBe("New");
    expect(edits["twitter:title"]).toBe("New");
  });

  it("fans an image edit to og:image + twitter:image only", () => {
    const edits = setSimpleField({}, "image", "https://new.png");
    expect(edits["og:image"]).toBe("https://new.png");
    expect(edits["twitter:image"]).toBe("https://new.png");
    expect(edits.title).toBeUndefined();
  });
});

describe("setTag", () => {
  it("sets one tag independently, leaving others untouched", () => {
    const edits: MetadataEdits = setTag({}, "og:title", "og only");
    expect(edits["og:title"]).toBe("og only");
    expect(edits["twitter:title"]).toBeUndefined();
  });
});

describe("applyEdits", () => {
  it("merges edits and rebuilds previews from the merged view", () => {
    const { metadata, previews } = applyEdits(meta(), { title: "Edited" });
    expect(metadata.title).toBe("Edited");
    expect(previews.google.title).toBe("Edited");
  });

  it("applies namespaced edits to the right bucket, independently", () => {
    const { metadata } = applyEdits(meta(), { "og:title": "og edit" });
    expect(metadata.og.title).toBe("og edit");
    expect(metadata.twitter.title).toBe("tw title");
  });

  it("does not mutate the base metadata", () => {
    const base = meta();
    applyEdits(base, { "og:title": "changed" });
    expect(base.og.title).toBe("og title");
  });
});
