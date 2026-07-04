import { buildPreviews } from "./previews";
import type { ParsedMetadata, PreviewModels } from "./types";

/**
 * edit overlay keyed by canonical tag path.
 * standard tags: "title", "description".
 * namespaced tags: "og:*", "twitter:*".
 * value = string override; undefined key = untouched.
 */
export type MetadataEdits = Record<string, string>;

/** tags exposed in advanced mode, grouped for the ui. */
export const EDITABLE_TAGS = {
  standard: ["title", "description"],
  og: ["og:title", "og:description", "og:image", "og:url", "og:site_name"],
  twitter: [
    "twitter:card",
    "twitter:title",
    "twitter:description",
    "twitter:image",
    "twitter:site",
    "twitter:creator",
  ],
} as const;

/** simple-mode fields fan out to the tags a marketer expects to change together. */
export const SIMPLE_FIELD_TAGS = {
  title: ["title", "og:title", "twitter:title"],
  description: ["description", "og:description", "twitter:description"],
  image: ["og:image", "twitter:image"],
} as const;

export type SimpleField = keyof typeof SIMPLE_FIELD_TAGS;

export function hasEdits(edits: MetadataEdits): boolean {
  return Object.keys(edits).length > 0;
}

/** read the effective value of a tag: edit if present, else the parsed value. */
export function tagValue(
  base: ParsedMetadata,
  edits: MetadataEdits,
  key: string,
): string {
  if (key in edits) return edits[key];
  return readBaseTag(base, key);
}

function readBaseTag(base: ParsedMetadata, key: string): string {
  if (key === "title") return base.title ?? "";
  if (key === "description") return base.description ?? "";
  if (key.startsWith("og:")) return base.og[key.slice(3)] ?? "";
  if (key.startsWith("twitter:")) return base.twitter[key.slice(8)] ?? "";
  return "";
}

/** set (or clear) one simple-mode field, fanning out to its underlying tags. */
export function setSimpleField(
  edits: MetadataEdits,
  field: SimpleField,
  value: string,
): MetadataEdits {
  const next = { ...edits };
  for (const key of SIMPLE_FIELD_TAGS[field]) next[key] = value;
  return next;
}

export function setTag(
  edits: MetadataEdits,
  key: string,
  value: string,
): MetadataEdits {
  return { ...edits, [key]: value };
}

/** layer edits onto parsed metadata, then rebuild previews from the merged view. */
export function applyEdits(
  base: ParsedMetadata,
  edits: MetadataEdits,
): { metadata: ParsedMetadata; previews: PreviewModels } {
  const merged: ParsedMetadata = {
    ...base,
    og: { ...base.og },
    twitter: { ...base.twitter },
  };

  for (const [key, value] of Object.entries(edits)) {
    if (key === "title") merged.title = value;
    else if (key === "description") merged.description = value;
    else if (key.startsWith("og:")) merged.og[key.slice(3)] = value;
    else if (key.startsWith("twitter:")) merged.twitter[key.slice(8)] = value;
  }

  return { metadata: merged, previews: buildPreviews(merged) };
}
