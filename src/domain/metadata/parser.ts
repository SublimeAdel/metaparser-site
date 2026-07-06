import "server-only";
import { parseHtml, parseUrl } from "@sublimeadel/metaparser";
import type { MetadataResult } from "./types";
import { REQUIRED_TAGS } from "./validation";

const TIMEOUT_MS = 8000;
const USER_AGENT =
  "MetaParserBot/1.0 (+https://github.com/SublimeAdel/metaparser)";

/** fetch + parse a validated url. assumes the url already passed validation. */
export async function fetchMetadata(url: string): Promise<MetadataResult> {
  return parseUrl(url, {
    requiredTags: [...REQUIRED_TAGS],
    fetchFavicon: true,
    requestOptions: {
      timeout: TIMEOUT_MS,
      userAgent: USER_AGENT,
      redirect: "follow",
    },
  });
}

/** parse a raw html string (no network) — for previewing un-deployed markup. */
export function parseHtmlString(html: string): MetadataResult {
  return parseHtml(html, { requiredTags: [...REQUIRED_TAGS] });
}
