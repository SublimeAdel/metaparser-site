"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[70vh] flex-col justify-center py-20">
      <div className="max-w-xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand-strong">
          <span className="size-1.5 rounded-full bg-brand" />
          Something broke
        </span>
        <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl">
          Well, that wasn't <span className="text-brand">supposed</span> to
          happen.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          An unexpected error got in the way. Try again — if it keeps happening,
          the details are in your console.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            onClick={reset}
            size="lg"
            className="h-12 gap-2 px-6 text-base"
          >
            <RotateCcw className="size-4" />
            Try again
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 px-6 text-base"
          >
            <Link href="/">Back home</Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}
