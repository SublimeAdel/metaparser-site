"use client";

import { useCallback, useMemo, useState, useTransition } from "react";
import {
  type ParseActionResult,
  parseHtmlAction,
  parseMetadataAction,
} from "@/app/parse/actions";
import {
  applyEdits,
  buildSeoReport,
  hasEdits,
  type MetadataEdits,
  type ParseResult,
  type SimpleField,
  setSimpleField,
  setTag,
} from "@/domain/metadata";

type Status = "idle" | "loading" | "ready" | "error";

export interface ParseController {
  status: Status;
  error: string | null;
  /** parse result with edits applied — what the previews + report render from. */
  result: ParseResult | null;
  /** original parse, untouched by edits (for the edit-panel base + reset). */
  original: ParseResult | null;
  edits: MetadataEdits;
  isEdited: boolean;
  parse: (url: string) => void;
  parseHtml: (html: string) => void;
  setSimple: (field: SimpleField, value: string) => void;
  setTag: (key: string, value: string) => void;
  resetEdits: () => void;
}

export function useParse(): ParseController {
  const [isPending, startTransition] = useTransition();
  const [original, setOriginal] = useState<ParseResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [edits, setEdits] = useState<MetadataEdits>({});

  const run = useCallback((action: () => Promise<ParseActionResult>) => {
    setError(null);
    startTransition(async () => {
      const res = await action();
      if (res.ok) {
        setOriginal(res.data);
        setEdits({});
      } else {
        setOriginal(null);
        setError(res.error);
      }
    });
  }, []);

  const parse = useCallback(
    (url: string) => run(() => parseMetadataAction(url)),
    [run],
  );

  const parseHtml = useCallback(
    (html: string) => run(() => parseHtmlAction(html)),
    [run],
  );

  const setSimple = useCallback((field: SimpleField, value: string) => {
    setEdits((prev) => setSimpleField(prev, field, value));
  }, []);

  const setTagEdit = useCallback((key: string, value: string) => {
    setEdits((prev) => setTag(prev, key, value));
  }, []);

  const resetEdits = useCallback(() => setEdits({}), []);

  const isEdited = hasEdits(edits);

  const result = useMemo<ParseResult | null>(() => {
    if (!original) return null;
    if (!isEdited) return original;
    const { metadata, previews } = applyEdits(original.metadata, edits);
    // re-score against the edited metadata so the report reflects live changes.
    return { metadata, previews, seo: buildSeoReport(metadata) };
  }, [original, edits, isEdited]);

  const status: Status = isPending
    ? "loading"
    : error
      ? "error"
      : original
        ? "ready"
        : "idle";

  return {
    status,
    error,
    result,
    original,
    edits,
    isEdited,
    parse,
    parseHtml,
    setSimple,
    setTag: setTagEdit,
    resetEdits,
  };
}
