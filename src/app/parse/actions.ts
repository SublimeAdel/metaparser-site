"use server";

import type { ParseResult } from "@/domain/metadata";
import {
  buildPreviews,
  buildSeoReport,
  normalize,
  validateUrl,
} from "@/domain/metadata";
import { fetchMetadata } from "@/domain/metadata/parser";

export type ParseActionResult =
  | { ok: true; data: ParseResult }
  | { ok: false; error: string };

export async function parseMetadataAction(
  rawUrl: string,
): Promise<ParseActionResult> {
  const valid = validateUrl(rawUrl);
  if (!valid.ok) return { ok: false, error: valid.message };

  try {
    const result = await fetchMetadata(valid.url);
    const metadata = normalize(result, valid.url);
    return {
      ok: true,
      data: {
        metadata,
        previews: buildPreviews(metadata),
        seo: buildSeoReport(metadata),
      },
    };
  } catch {
    return {
      ok: false,
      error: "couldn't reach that page — check the url and try again",
    };
  }
}
