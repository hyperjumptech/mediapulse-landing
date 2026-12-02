import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: (process.env.NEXT_OUTPUT as "standalone" | "export") || "standalone",
  // GitHub Pages serves project sites from a subpath, e.g. /<repo-name>
  basePath: process.env.NEXT_BASE_PATH || "",
  images:
    process.env.NEXT_OUTPUT === "export" ? { unoptimized: true } : undefined,
};

export default nextConfig;
