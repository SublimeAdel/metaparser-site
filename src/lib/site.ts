export const site = {
  name: "MetaParser",
  title: "MetaParser — see how your links look everywhere",
  description:
    "Paste a URL and preview its metadata exactly as it appears on Google, Facebook, LinkedIn, Slack, and X. Free, open source, and fast.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://metaparser.xyz").replace(
    /\/$/,
    "",
  ),
  repo: "https://github.com/SublimeAdel/metaparser",
  npm: "https://www.npmjs.com/package/@sublimeadel/metaparser",
} as const;

export const author = {
  name: "Mohammed Adel",
  email: "mohammedadelomar11@gmail.com",
  github: "https://github.com/SublimeAdel",
  githubHandle: "SublimeAdel",
  linkedin: "https://www.linkedin.com/in/sublimeadel/",
} as const;
