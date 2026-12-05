import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Keep static generation light on Windows/dev machines (avoids OOM with many workers).
  experimental: {
    cpus: 1,
    staticGenerationMaxConcurrency: 2,
  },
};

export default nextConfig;
