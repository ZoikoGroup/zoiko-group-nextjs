import type { NextConfig } from "next";

// The legacy redirects that used to live here are now handled by the web
// server (Caddy), because static export does not support Next.js redirects().

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
