"use client";

import { bodyFont, displayFont } from "@/lib/fonts";
import "./globals.css";

// last-resort boundary: fires when the root layout itself throws, so it must
// render its own <html>/<body> and can't use the site chrome.
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="grid min-h-screen place-items-center bg-paper px-6 text-ink">
        <div className="max-w-md text-center">
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
            Something went very wrong.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            The app hit a fatal error. Reloading usually clears it.
          </p>
          <button
            type="button"
            onClick={reset}
            className="clickable mt-8 h-12 rounded-4xl bg-brand px-6 text-base font-medium text-on-brand transition-colors hover:bg-brand-strong"
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
