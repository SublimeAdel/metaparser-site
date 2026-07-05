import { hostname, serpPath } from "@/lib/url";
import type {
  GooglePreview,
  OgPreview,
  ParsedMetadata,
  PreviewModels,
  TwitterCardType,
  TwitterPreview,
} from "./types";

function pick(...values: (string | undefined)[]): string | undefined {
  return values.find((v) => v && v.trim().length > 0);
}

// google truncates by pixel width, not character count — the card clamps the
// title to one line and the description to two, matching the real serp.
function googlePreview(meta: ParsedMetadata): GooglePreview {
  const url = meta.canonicalUrl ?? meta.requestedUrl;
  return {
    title: pick(meta.title, meta.og.title, hostname(url)) ?? "Untitled",
    description:
      pick(meta.description, meta.og.description) ??
      "No description available for this page.",
    displayUrl: serpPath(url),
    favicon: meta.favicon,
    siteName: meta.siteName,
  };
}

function ogPreview(meta: ParsedMetadata): OgPreview {
  const url = meta.canonicalUrl ?? meta.requestedUrl;
  return {
    title: pick(meta.og.title, meta.title, hostname(url)) ?? "Untitled",
    description:
      pick(meta.og.description, meta.description) ?? "No description provided.",
    image: pick(meta.og.image, meta.twitter.image),
    domain: hostname(url).toUpperCase(),
    siteName: meta.siteName,
  };
}

function twitterCardType(meta: ParsedMetadata): TwitterCardType {
  const card = meta.twitter.card?.toLowerCase();
  if (card === "summary_large_image") return "summary_large_image";
  if (card === "summary") return "summary";
  // default to large image when an image exists, matching x's own behavior.
  return (meta.twitter.image ?? meta.og.image)
    ? "summary_large_image"
    : "summary";
}

function twitterPreview(meta: ParsedMetadata): TwitterPreview {
  const url = meta.canonicalUrl ?? meta.requestedUrl;
  return {
    card: twitterCardType(meta),
    title:
      pick(meta.twitter.title, meta.og.title, meta.title, hostname(url)) ??
      "Untitled",
    description:
      pick(meta.twitter.description, meta.og.description, meta.description) ??
      "",
    image: pick(meta.twitter.image, meta.og.image),
    domain: hostname(url),
    creator: meta.twitter.creator ?? meta.twitter.site,
  };
}

export function buildPreviews(meta: ParsedMetadata): PreviewModels {
  return {
    google: googlePreview(meta),
    og: ogPreview(meta),
    twitter: twitterPreview(meta),
  };
}
