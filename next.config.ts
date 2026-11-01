import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Always render <title>, description, canonical, hreflang and Open Graph tags
  // in <head> for every visitor (including Googlebot), instead of streaming them
  // into <body>. Search engines ignore canonical/hreflang outside <head>.
  htmlLimitedBots: /.*/,
  // Old product address (renamed 2026-10-25) keeps its search ranking.
  // HTTPS only, for one year (salifoods.com and all subdomains use HTTPS through Cloudflare).
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    ] }];
  },
  async redirects() {
    return [{ source: '/:lang(en|sv)/products/mazafati-bam-dates', destination: '/:lang/products/mazafati-dates', permanent: true }];
  },
};

export default nextConfig;
