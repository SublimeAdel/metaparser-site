import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Toaster } from "@/components/ui/sonner";
import { bodyFont, displayFont } from "@/lib/fonts";
import { author, site } from "@/lib/site";
import {
  organizationJsonLd,
  softwareApplicationJsonLd,
  stringifyJsonLd,
  websiteJsonLd,
} from "@/lib/structured-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "metadata",
    "open graph",
    "og tags",
    "twitter card",
    "seo preview",
    "meta tags",
    "link preview",
    "metadata checker",
    "open graph preview",
    "social preview tool",
    "serp preview",
    "html metadata parser",
  ],
  authors: [{ name: author.name, url: author.github }],
  creator: author.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: site.url,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MetaParser link preview workbench",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

const rootJsonLd = [
  organizationJsonLd(),
  websiteJsonLd(),
  softwareApplicationJsonLd(),
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full`}
      style={{ colorScheme: "light" }}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <script type="application/ld+json">
          {stringifyJsonLd(rootJsonLd)}
        </script>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
