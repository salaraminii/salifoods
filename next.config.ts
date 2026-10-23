import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Always render <title>, description, canonical, hreflang and Open Graph tags
  // in <head> for every visitor (including Googlebot), instead of streaming them
  // into <body>. Search engines ignore canonical/hreflang outside <head>.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
