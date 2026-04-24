import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  /** gzip for dynamic responses (default true; kept explicit for ops clarity). */
  compress: true,
  productionBrowserSourceMaps: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
