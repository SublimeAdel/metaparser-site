"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  type SyntheticEvent,
  useCallback,
  useId,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { notify } from "@/components/ui/notify";
import { validateUrl } from "@/domain/metadata";
import { usePasteUrl } from "@/hooks/use-paste-url";
import { cn } from "@/lib/cn";

interface UrlFormProps {
  autoFocus?: boolean;
  className?: string;
  /** listen for a url pasted anywhere on the page. enable on one form per page only. */
  pasteToParse?: boolean;
}

/** validates the url locally, then routes to the parse page. */
export function UrlForm({ autoFocus, className, pasteToParse }: UrlFormProps) {
  const router = useRouter();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = useCallback(
    (raw: string) => {
      const result = validateUrl(raw);
      if (!result.ok) {
        setError(result.message);
        inputRef.current?.focus();
        return;
      }
      setError(null);
      setSubmitting(true);
      router.push(`/parse?url=${encodeURIComponent(result.url)}`);
    },
    [router],
  );

  // paste stages the url (validated + normalized) and focuses parse so the
  // user can review, then hit enter — invalid pastes toast and stage nothing.
  const onPaste = useCallback(
    (raw: string) => {
      if (!pasteToParse) return;
      const result = validateUrl(raw);
      if (!result.ok) {
        notify.error("Can't parse that link", result.message);
        return;
      }
      setError(null);
      if (inputRef.current) inputRef.current.value = result.url;
      buttonRef.current?.focus();
    },
    [pasteToParse],
  );

  usePasteUrl(onPaste);

  function onSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    submit(inputRef.current?.value ?? "");
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("w-full", className)}
      aria-label="Parse a URL"
    >
      <div
        className={cn(
          "flex flex-col gap-2 rounded-[1.4rem] border border-hairline bg-paper p-2 shadow-[0_20px_50px_-30px] shadow-ink/25 transition-colors focus-within:border-brand/60 sm:flex-row sm:items-center",
          error && "border-destructive/60",
        )}
      >
        <Input
          ref={inputRef}
          autoFocus={autoFocus}
          type="url"
          inputMode="url"
          name="url"
          placeholder="paste any url, e.g. stripe.com"
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          onChange={() => error && setError(null)}
          className="h-12 flex-1 border-0 bg-transparent px-4 text-base shadow-none focus-visible:ring-0 dark:bg-transparent"
        />
        <Button
          ref={buttonRef}
          type="submit"
          size="lg"
          disabled={submitting}
          className="h-12 gap-2 px-6 text-base"
        >
          {submitting ? "Parsing…" : "Parse"}
          {!submitting && <ArrowRight className="size-4" />}
        </Button>
      </div>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 px-2 text-sm text-destructive"
        >
          {error}
        </p>
      )}
    </form>
  );
}
