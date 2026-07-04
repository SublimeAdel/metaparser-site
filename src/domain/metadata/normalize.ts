import type { MetadataResult, ParsedMetadata } from "./types";

function findTag(result: MetadataResult, name: string): string | undefined {
  const hit = result.tags.find(
    (t) => t.tag.toLowerCase() === name.toLowerCase(),
  );
  return hit?.value;
}

/** collapse a MetadataResult into a canonical view, resolving the common fallbacks. */
export function normalize(
  result: MetadataResult,
  requestedUrl: string,
): ParsedMetadata {
  const canonicalUrl =
    result.og.url ?? findTag(result, "canonical") ?? result.url ?? requestedUrl;

  const siteName = result.og.site_name ?? result.twitter.site;

  return {
    requestedUrl,
    title: result.title ?? result.og.title ?? result.twitter.title,
    description:
      result.description ?? result.og.description ?? result.twitter.description,
    favicon: result.favicon,
    canonicalUrl,
    siteName,
    og: result.og,
    twitter: result.twitter,
    jsonld: result.jsonld ?? [],
    tags: result.tags,
  };
}
