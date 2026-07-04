"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ParseResult } from "@/domain/metadata";
import { GoogleCard } from "./google-card";
import { OgCard } from "./og-card";
import { SeoReport } from "./seo-report";
import { TagTable } from "./tag-table";
import { TwitterCard } from "./twitter-card";

const TABS = [
  { value: "google", label: "Google" },
  { value: "og", label: "Link share" },
  { value: "twitter", label: "X / Twitter" },
  { value: "tags", label: "Tags & SEO" },
];

export function PreviewTabs({ result }: { result: ParseResult }) {
  return (
    <Tabs defaultValue="google" className="gap-6">
      <TabsList className="flex-wrap">
        {TABS.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="google">
        <GoogleCard preview={result.previews.google} />
      </TabsContent>
      <TabsContent value="og">
        <OgCard preview={result.previews.og} />
      </TabsContent>
      <TabsContent value="twitter">
        <TwitterCard preview={result.previews.twitter} />
      </TabsContent>
      <TabsContent value="tags" className="grid gap-8">
        <SeoReport report={result.seo} />
        <div>
          <h3 className="mb-3 font-display text-lg tracking-tight">
            All meta tags
          </h3>
          <TagTable tags={result.metadata.tags} />
        </div>
      </TabsContent>
    </Tabs>
  );
}
