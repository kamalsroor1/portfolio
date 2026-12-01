import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  turbopack: {},
  // Post-processes the exported HTML: Next's scripts start on first interaction/idle (see the file).
  adapterPath: path.join(process.cwd(), "scripts/lazy-hydration-adapter.mjs"),
};

export default nextConfig;
