import type { MetadataResult, Metatag } from "@sublimeadel/metaparser";

export type { MetadataResult, Metatag };

/** canonical view of a page's metadata after fallbacks are resolved. */
export interface ParsedMetadata {
  /** the url that was actually parsed (post-scheme-normalization). */
  requestedUrl: string;
  title?: string;
  description?: string;
  favicon?: string;
  canonicalUrl?: string;
  siteName?: string;
  og: Record<string, string>;
  twitter: Record<string, string>;
  jsonld: unknown[];
  tags: Metatag[];
}

export interface GooglePreview {
  title: string;
  description: string;
  displayUrl: string;
  favicon?: string;
  siteName?: string;
}

export interface OgPreview {
  title: string;
  description: string;
  image?: string;
  domain: string;
  siteName?: string;
}

export type TwitterCardType = "summary" | "summary_large_image";

export interface TwitterPreview {
  card: TwitterCardType;
  title: string;
  description: string;
  image?: string;
  domain: string;
  creator?: string;
}

export interface PreviewModels {
  google: GooglePreview;
  og: OgPreview;
  twitter: TwitterPreview;
}

export type SeoSeverity = "error" | "warning" | "info";

export interface SeoIssue {
  id: string;
  severity: SeoSeverity;
  title: string;
  detail: string;
}

export interface SeoReport {
  score: number;
  issues: SeoIssue[];
}

/** the full result surface returned by the parse server action. */
export interface ParseResult {
  metadata: ParsedMetadata;
  previews: PreviewModels;
  seo: SeoReport;
}
