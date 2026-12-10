import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Serve prerendered pages (/, /resident) from the build output. They read data/*.csv with fs at build
// time; Workers have no filesystem, so re-rendering them at request time would fail.
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
