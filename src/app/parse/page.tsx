import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { MetaparserCredit } from "@/components/marketing/metaparser-credit";
import { ParseWorkspace } from "@/components/parse/parse-workspace";

export const metadata: Metadata = {
  title: "Parse a URL",
  description:
    "Preview any URL's metadata across Google, Facebook, LinkedIn, Slack, and X — then edit it live.",
  alternates: { canonical: "/parse" },
};

interface ParsePageProps {
  searchParams: Promise<{ url?: string }>;
}

export default async function ParsePage({ searchParams }: ParsePageProps) {
  const { url } = await searchParams;

  return (
    <Container className="py-14 sm:py-20">
      <header className="max-w-xl">
        <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
          Parse a URL
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          See its metadata across search and social — then edit to compare.
        </p>
        <MetaparserCredit
          className="mt-3 text-sm"
          label="Parsed with metaparser"
        />
      </header>
      <div className="mt-8">
        <ParseWorkspace initialUrl={url} />
      </div>
    </Container>
  );
}
