import type { NextConfig } from "next";

// `npm run build:static` sets NEXT_OUTPUT=export to emit a fully static site
// in `out/` for Cloudflare Workers Static Assets. Cache Components and
// Partial Prefetching are not supported with `output: "export"`, so they are
// only enabled for the normal dev / server build.
const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? { output: "export" as const, images: { unoptimized: true } }
    : { cacheComponents: true, partialPrefetching: true }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
