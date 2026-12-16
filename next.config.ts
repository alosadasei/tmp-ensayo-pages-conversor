import type { NextConfig } from "next";

const basePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig =
  basePath === undefined
    ? { cacheComponents: true, partialPrefetching: true }
    : { output: "export", basePath };

export default nextConfig;
