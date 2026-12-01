import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Root canonical and og:url otherwise drop the trailing slash.
  trailingSlash: true,
};

export default nextConfig;
