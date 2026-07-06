import { z } from "zod";

/** tags we always ask metaparser to validate, surfaced in the seo report. */
export const REQUIRED_TAGS = [
  "title",
  "description",
  "og:title",
  "og:description",
  "og:image",
  "og:url",
  "twitter:card",
] as const;

const PRIVATE_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\./,
  /^0\./,
  /^10\./,
  /^169\.254\./,
  /^192\.168\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^::1$/,
  /^\[?::1\]?$/,
  /\.local$/i,
];

function isBlockedHost(host: string): boolean {
  const h = host.replace(/^\[|\]$/g, "");
  return PRIVATE_HOST_PATTERNS.some((p) => p.test(h));
}

export const urlSchema = z
  .string()
  .trim()
  .min(1, "enter a url to parse")
  // only prepend a scheme when none is present; a non-http scheme (ftp://, …)
  // is kept as-is so the protocol check below can reject it.
  .transform((value) =>
    /^[a-z][\w+.-]*:\/\//i.test(value) ? value : `https://${value}`,
  )
  .superRefine((value, ctx) => {
    let parsed: URL;
    try {
      parsed = new URL(value);
    } catch {
      ctx.addIssue({ code: "custom", message: "that doesn't look like a url" });
      return;
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      ctx.addIssue({
        code: "custom",
        message: "only http and https urls work",
      });
    }
    if (isBlockedHost(parsed.hostname)) {
      ctx.addIssue({
        code: "custom",
        message: "private and local addresses can't be parsed",
      });
    }
  });

export type UrlValidation =
  | { ok: true; url: string }
  | { ok: false; message: string };

export function validateUrl(input: string): UrlValidation {
  const result = urlSchema.safeParse(input);
  if (result.success) return { ok: true, url: result.data };
  return {
    ok: false,
    message: result.error.issues[0]?.message ?? "invalid url",
  };
}

export type HtmlValidation =
  | { ok: true; html: string }
  | { ok: false; message: string };

/** accept anything that plausibly contains markup with metadata. */
export function validateHtml(input: string): HtmlValidation {
  const html = input.trim();
  if (!html) return { ok: false, message: "paste some html to parse" };
  if (!/<[a-z!]/i.test(html)) {
    return { ok: false, message: "that doesn't look like html" };
  }
  return { ok: true, html };
}
