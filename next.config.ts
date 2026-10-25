import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Always render <title>, description, canonical, hreflang and Open Graph tags
  // in <head> for every visitor (including Googlebot), instead of streaming them
  // into <body>. Search engines ignore canonical/hreflang outside <head>.
  htmlLimitedBots: /.*/,
  // Old product address (renamed 2026-10-25) keeps its search ranking.
  async redirects() {
    return [{ source: '/:lang(en|sv)/products/mazafati-bam-dates', destination: '/:lang/products/mazafati-dates', permanent: true }];
  },
};

export default nextConfig;
