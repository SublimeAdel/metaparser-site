import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  serverExternalPackages: ["@sublimeadel/metaparser", "cheerio"],
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
