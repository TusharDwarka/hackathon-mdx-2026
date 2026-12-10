import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents / partialPrefetching are off: nothing uses "use cache", and OpenNext on Cloudflare
  // hangs every page with them on (https://github.com/opennextjs/opennextjs-cloudflare/pull/1318).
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
