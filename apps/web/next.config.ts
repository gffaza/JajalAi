import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@project-lab/ai",
    "@project-lab/analytics",
    "@project-lab/auth",
    "@project-lab/config",
    "@project-lab/database",
    "@project-lab/experiment-001",
    "@project-lab/payments",
    "@project-lab/rate-limit",
    "@project-lab/ui",
  ],
};

export default nextConfig;
