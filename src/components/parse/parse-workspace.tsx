"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { notify } from "@/components/ui/notify";
import { Skeleton } from "@/components/ui/skeleton";
import { validateUrl } from "@/domain/metadata";
import { useParse } from "@/hooks/use-parse";
import { usePasteUrl } from "@/hooks/use-paste-url";
import { EditPanel } from "./edit-panel";
import { ParseInput } from "./parse-input";
import { PreviewTabs } from "./preview-tabs";

export function ParseWorkspace({ initialUrl }: { initialUrl?: string }) {
  const parser = useParse();
  const { parse, parseHtml } = parser;
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const autoParsed = useRef(false);
  const [inputError, setInputError] = useState<string | null>(null);

  // url submit / ?url= deep-link both validate then parse. "type" shows an
  // inline field error; "link" has no field context so it toasts.
  const submitUrl = useCallback(
    (raw: string, source: "type" | "link" = "type") => {
      const valid = validateUrl(raw);
      if (!valid.ok) {
        if (source === "type") setInputError(valid.message);
        else notify.error("Can't parse that link", valid.message);
        return;
      }
      setInputError(null);
      if (inputRef.current) inputRef.current.value = valid.url;
      parse(valid.url);
    },
    [parse],
  );

  // html is validated inside the action; a bad paste surfaces as an inline error.
  const submitHtml = useCallback(
    (html: string) => {
      setInputError(null);
      parseHtml(html);
    },
    [parseHtml],
  );

  const onUrl = useCallback(
    () => submitUrl(inputRef.current?.value ?? "", "type"),
    [submitUrl],
  );

  // paste stages the url (validated + normalized) and focuses parse so the
  // user reviews then hits enter — invalid pastes toast and stage nothing.
  const onPaste = useCallback((raw: string) => {
    const valid = validateUrl(raw);
    if (!valid.ok) {
      notify.error("Can't parse that link", valid.message);
      return;
    }
    setInputError(null);
    if (inputRef.current) inputRef.current.value = valid.url;
    buttonRef.current?.focus();
  }, []);

  // auto-parse once when arriving with ?url= — validated like any other entry.
  useEffect(() => {
    if (!initialUrl || autoParsed.current) return;
    autoParsed.current = true;
    submitUrl(initialUrl, "link");
  }, [initialUrl, submitUrl]);

  usePasteUrl(onPaste);

  const { status, error, result, original } = parser;
  const showError = inputError ?? (status === "error" ? error : null);

  return (
    <div className="grid gap-10">
      <ParseInput
        loading={status === "loading"}
        error={showError}
        urlRef={inputRef}
        buttonRef={buttonRef}
        onUrl={onUrl}
        onHtml={submitHtml}
        onClearError={() => inputError && setInputError(null)}
      />

      {status === "loading" && <LoadingState />}

      {status === "ready" && result && original && (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="min-w-0">
            <PreviewTabs result={result} />
          </div>
          <EditPanel
            base={original.metadata}
            edits={parser.edits}
            isEdited={parser.isEdited}
            onSimple={parser.setSimple}
            onTag={parser.setTag}
            onReset={parser.resetEdits}
          />
        </div>
      )}

      {status === "idle" && !initialUrl && <EmptyState />}
    </div>
  );
}

function LoadingState() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="grid gap-4">
        <Skeleton className="h-9 w-72" />
        <Skeleton className="h-48 w-full max-w-125 rounded-2xl" />
      </div>
      <Skeleton className="h-80 w-full rounded-2xl" />
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-hairline border-dashed bg-paper-2 px-6 py-16 text-center">
      <p className="font-display text-xl tracking-tight">
        Paste a link to get started.
      </p>
      <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
        We'll show you how it looks on Google, in a link share, and on X — plus
        an honest SEO report.
      </p>
    </div>
  );
}
