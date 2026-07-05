import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col justify-center py-20">
      <div className="max-w-xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand-strong">
          <span className="size-1.5 rounded-full bg-brand" />
          404
        </span>
        <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl">
          This page slipped through the{" "}
          <span className="text-brand">cracks</span>.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          The link you followed doesn't exist — or never did. Let's get you back
          to parsing.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="h-12 gap-2 px-6 text-base">
            <Link href="/parse">
              Parse a URL
              <ArrowRight className="size-4" />
            </Link>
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
