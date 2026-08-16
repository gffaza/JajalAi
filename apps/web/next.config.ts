import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@project-lab/ai",
    "@project-lab/analytics",
    "@project-lab/auth",
    "@project-lab/config",
    "@project-lab/database",
    "@project-lab/rate-limit",
  ],
};

export default nextConfig;
