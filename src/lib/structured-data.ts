import { author, site } from "@/lib/site";

type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

export type JsonLd = { [key: string]: JsonLdValue };

export const faqItems = [
  {
    question: "What is MetaParser?",
    answer:
      "MetaParser is a free metadata preview tool for checking how a public URL appears in Google search results, Open Graph link shares, Slack, LinkedIn, Facebook, and X.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. Paste a URL or a page's HTML, preview the metadata, and edit the title, description, or image locally in the browser.",
  },
  {
    question: "Can I preview a site before it is deployed?",
    answer:
      "Yes. Switch to HTML mode and paste the page head markup to preview metadata from a local build, staging branch, or draft page without making it public.",
  },
  {
    question: "Does MetaParser change my website metadata?",
    answer:
      "No. Edits are temporary preview changes only. Use them to compare title, description, and share image ideas before updating your own site.",
  },
  {
    question: "Is MetaParser open source?",
    answer:
      "Yes. The site is built on the open-source metaparser package and links to the project source and npm package.",
  },
] as const;

export function stringifyJsonLd(data: JsonLd | JsonLd[]) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#author`,
    name: author.name,
    url: author.github,
    sameAs: [author.github, author.linkedin],
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": `${site.url}/#author` },
  };
}

export function softwareApplicationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${site.url}/#software`,
    name: site.name,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    url: site.url,
    description: site.description,
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Google search result metadata preview",
      "Open Graph link preview",
      "Twitter card preview",
      "Raw meta tag inspection",
      "SEO metadata feedback",
      "HTML metadata preview before deployment",
    ],
    creator: { "@id": `${site.url}/#author` },
  };
}

export function faqPageJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/faq#faq`,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function aboutPageJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${site.url}/about#about`,
    url: `${site.url}/about`,
    name: "About MetaParser",
    description:
      "Why MetaParser exists, who it helps, and how the open-source metadata preview tool works.",
    mainEntity: { "@id": `${site.url}/#software` },
    isPartOf: { "@id": `${site.url}/#website` },
  };
}
