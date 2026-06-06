import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // typedRoutes disabled to allow dynamic href values
  // typedRoutes: true,
};

export default nextConfig;
