"use client";

import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import {
  type SyntheticEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { notify } from "@/components/ui/notify";
import { Skeleton } from "@/components/ui/skeleton";
import { validateUrl } from "@/domain/metadata";
import { useParse } from "@/hooks/use-parse";
import { usePasteUrl } from "@/hooks/use-paste-url";
import { cn } from "@/lib/cn";
import { EditPanel } from "./edit-panel";
import { PreviewTabs } from "./preview-tabs";

export function ParseWorkspace({ initialUrl }: { initialUrl?: string }) {
  const parser = useParse();
  const { parse } = parser;
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const autoParsed = useRef(false);
  const [inputError, setInputError] = useState<string | null>(null);

  // typed submit + ?url= deep-link both validate then parse. "type" shows an
  // inline field error; "link" has no field context so it toasts.
  const submit = useCallback(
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
    submit(initialUrl, "link");
  }, [initialUrl, submit]);

  usePasteUrl(onPaste);

  function onSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    submit(inputRef.current?.value ?? "", "type");
  }

  const { status, error, result, original } = parser;
  const showError = inputError ?? (status === "error" ? error : null);

  return (
    <div className="grid gap-10">
      <form onSubmit={onSubmit} noValidate aria-label="Parse a URL">
        <div
          className={cn(
            "flex flex-col gap-2 rounded-[1.4rem] border border-hairline bg-paper p-2 shadow-[0_20px_50px_-30px] shadow-ink/25 transition-colors focus-within:border-brand/60 sm:flex-row sm:items-center",
            showError && "border-destructive/60",
          )}
        >
          <Input
            ref={inputRef}
            type="url"
            inputMode="url"
            name="url"
            placeholder="paste any url, e.g. stripe.com"
            aria-invalid={!!showError}
            onChange={() => inputError && setInputError(null)}
            className="h-12 flex-1 border-0 bg-transparent px-4 text-base shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
          <Button
            ref={buttonRef}
            type="submit"
            size="lg"
            disabled={status === "loading"}
            className="h-12 gap-2 px-6 text-base"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Parsing…
              </>
            ) : (
              <>
                Parse
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </div>
        {showError && (
          <p
            role="alert"
            className="mt-2 flex items-center gap-1.5 px-2 text-sm text-destructive"
          >
            <AlertCircle className="size-4" />
            {showError}
          </p>
        )}
      </form>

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
        <Skeleton className="h-48 w-full max-w-[500px] rounded-2xl" />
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
