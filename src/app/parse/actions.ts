"use server";

import type { ParseResult } from "@/domain/metadata";
import {
  buildPreviews,
  buildSeoReport,
  normalize,
  validateHtml,
  validateUrl,
} from "@/domain/metadata";
import { fetchMetadata, parseHtmlString } from "@/domain/metadata/parser";

// html paste has no source url; fall back to a neutral host for the domain
// breadcrumb when the markup doesn't declare og:url / canonical.
const HTML_FALLBACK_URL = "https://example.com";

export type ParseActionResult =
  | { ok: true; data: ParseResult }
  | { ok: false; error: string };

function toResult(
  result: Awaited<ReturnType<typeof fetchMetadata>>,
  requestedUrl: string,
): ParseResult {
  const metadata = normalize(result, requestedUrl);
  return {
    metadata,
    previews: buildPreviews(metadata),
    seo: buildSeoReport(metadata),
  };
}

export async function parseMetadataAction(
  rawUrl: string,
): Promise<ParseActionResult> {
  const valid = validateUrl(rawUrl);
  if (!valid.ok) return { ok: false, error: valid.message };

  try {
    const result = await fetchMetadata(valid.url);
    return { ok: true, data: toResult(result, valid.url) };
  } catch {
    return {
      ok: false,
      error: "couldn't reach that page — check the url and try again",
    };
  }
}

export async function parseHtmlAction(
  rawHtml: string,
): Promise<ParseActionResult> {
  const valid = validateHtml(rawHtml);
  if (!valid.ok) return { ok: false, error: valid.message };

  try {
    const result = parseHtmlString(valid.html);
    return { ok: true, data: toResult(result, HTML_FALLBACK_URL) };
  } catch {
    return { ok: false, error: "couldn't parse that html" };
  }
}
