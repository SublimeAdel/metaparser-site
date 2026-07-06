"use client";

import { AlertCircle, ArrowRight, HelpCircle, Loader2 } from "lucide-react";
import { type SyntheticEvent, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/cn";

type Mode = "url" | "html";

const MODES: { value: Mode; label: string }[] = [
  { value: "url", label: "URL" },
  { value: "html", label: "HTML" },
];

interface ParseInputProps {
  loading: boolean;
  error: string | null;
  urlRef: React.RefObject<HTMLInputElement | null>;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
  onUrl: () => void;
  onHtml: (html: string) => void;
  onClearError: () => void;
}

export function ParseInput({
  loading,
  error,
  urlRef,
  buttonRef,
  onUrl,
  onHtml,
  onClearError,
}: ParseInputProps) {
  const [mode, setMode] = useState<Mode>("url");
  const htmlRef = useRef<HTMLTextAreaElement>(null);

  function onSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === "url") onUrl();
    else onHtml(htmlRef.current?.value ?? "");
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Parse a URL or HTML">
      <div className="mb-3 flex items-center gap-2">
        <div
          role="tablist"
          aria-label="Input mode"
          className="flex gap-1 rounded-full bg-paper-3 p-1"
        >
          {MODES.map((m) => {
            const active = m.value === mode;
            return (
              <button
                key={m.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setMode(m.value);
                  onClearError();
                }}
                className={cn(
                  "clickable rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-brand text-on-brand shadow-[0_4px_12px_-4px] shadow-brand/50"
                    : "text-muted-foreground hover:text-ink",
                )}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <Popover>
          <PopoverTrigger
            aria-label="What's the HTML option?"
            className="clickable grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-paper-2 hover:text-ink"
          >
            <HelpCircle className="size-4" />
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="w-80 rounded-2xl border-hairline bg-paper p-4"
          >
            <p className="font-display text-base tracking-tight text-ink">
              Parse HTML directly
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Paste the raw HTML of a page's{" "}
              <code className="rounded bg-paper-2 px-1 py-0.5 font-mono text-xs">
                &lt;head&gt;
              </code>{" "}
              to preview how a build looks before it's live — check a dev branch
              without deploying it anywhere.
            </p>
          </PopoverContent>
        </Popover>
      </div>

      {mode === "url" ? (
        <div
          className={cn(
            "flex flex-col gap-2 rounded-[1.4rem] border border-hairline bg-paper p-2 shadow-[0_20px_50px_-30px] shadow-ink/25 transition-colors focus-within:border-brand/60 sm:flex-row sm:items-center",
            error && "border-destructive/60",
          )}
        >
          <Input
            ref={urlRef}
            type="url"
            inputMode="url"
            name="url"
            placeholder="paste any url, e.g. stripe.com"
            aria-invalid={!!error}
            onChange={onClearError}
            className="h-12 flex-1 border-0 bg-transparent px-4 text-base shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
          <SubmitButton buttonRef={buttonRef} loading={loading} />
        </div>
      ) : (
        <div
          className={cn(
            "grid gap-3 rounded-[1.4rem] border border-hairline bg-paper p-3 shadow-[0_20px_50px_-30px] shadow-ink/25 transition-colors focus-within:border-brand/60",
            error && "border-destructive/60",
          )}
        >
          <Textarea
            ref={htmlRef}
            name="html"
            placeholder={
              '<head>\n  <title>My page</title>\n  <meta property="og:title" content="…" />\n</head>'
            }
            aria-invalid={!!error}
            onChange={onClearError}
            rows={8}
            className="resize-y border-0 bg-transparent font-mono text-sm shadow-none focus-visible:ring-0"
          />
          <div className="flex justify-end">
            <SubmitButton buttonRef={buttonRef} loading={loading} />
          </div>
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="mt-2 flex items-center gap-1.5 px-2 text-sm text-destructive"
        >
          <AlertCircle className="size-4" />
          {error}
        </p>
      )}
    </form>
  );
}

function SubmitButton({
  buttonRef,
  loading,
}: {
  buttonRef: React.RefObject<HTMLButtonElement | null>;
  loading: boolean;
}) {
  return (
    <Button
      ref={buttonRef}
      type="submit"
      size="lg"
      disabled={loading}
      className="h-12 gap-2 px-6 text-base"
    >
      {loading ? (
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
  );
}
