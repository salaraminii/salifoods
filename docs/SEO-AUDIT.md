# Sali Foods — SEO and migration readiness

Audit date: 15 October 2026. Site: https://salar-foods.salar-7.chatgpt.site

The technical SEO foundation passes the source and server-rendering checks below. A separate Cloudflare Workers/D1 application is prepared and builds successfully. The site has not yet moved to a user-owned Cloudflare account or final domain. Search rankings, Google indexing, backlinks and real-user performance are not established by these tests.

## Findings and changes

| Area | Result |
| --- | --- |
| Crawlable content | 23 products (21 dried fruits and two dates), seven categories, English and Swedish. Product names and navigation use real crawlable links; content is server-rendered. |
| Page metadata | 76 pages checked for unique titles, descriptions, canonicals and English/Swedish/x-default alternatives. Updated catalogue, about and quote descriptions to cover dates and the full current range. |
| Domain migration | Central public build configuration controls canonical, sitemap, social and structured-data origins. Export setup validates the final HTTPS hostname; rebuild is required when it changes. |
| Structured data | Added linked Organization, WebSite and homepage WebPage entities; collection pages describe their actual product lists; Product and BreadcrumbList markup retained. JSON parses successfully and product URLs match canonicals. |
| Product rich results | Quote-only catalogue has no public offers or reviews. Product schema is semantic markup; Google Product snippet eligibility is not claimed. No price, rating, stock or certification was invented. |
| Languages | Reciprocal en/sv/x-default page and sitemap links; Swedish/English HTML language handling retained; social locales added. |
| Sitemap | 72 canonical public marketing/product URLs. No admin, API or noindex image-credit entries. Privacy remains accessible through the footer. |
| Index controls | Production remains indexable. Test build has noindex metadata and headers, while allowing crawlers to read those directives. Admin/API responses have noindex and private/no-store headers. |
| Images | 320 rendered image elements across audited pages have alt attributes and explicit dimensions; local src/srcset files exist. Responsive WebP, lazy noncritical images and high-priority homepage imagery are retained. This is not an image-rights audit. |
| Internal navigation | 2,954 rendered internal links resolve to known routes or local files, including shared navigation and footer. |
| Homepage clarity | Product-specific English/Swedish headline and wholesale copy; matching metadata and WebPage description. Header quote action retained; duplicate hero links removed. |
| Accessibility and motion | Added a labelled back-to-top button after scrolling, keyboard focus return and reduced-motion support. Existing native dialogs, image zoom, pause controls and reduced-motion behavior retained. Interaction/browser and screen-reader QA are still needed on the deployed final hostname. |
| Owner inbox | Current host keeps its existing ChatGPT owner authorization. Export uses verified Cloudflare Access JWTs and exact owner-email matching; no reliance on spoofable ChatGPT headers. |
| Enquiries | Persistent D1 writes, bounded input validation, same-origin checks, rate limits, idempotent retry handling, owner API permissions, CSV escaping and the complete paginated owner backup pass synthetic tests. Email notification delivery remains unconnected. |

## Verification performed

- TypeScript no-emit checks on the current site and exported application.
- Bilingual SEO/rendering audit: 76 pages, 76 unique titles, 2,954 internal link occurrences, 320 image elements, 126 JSON-LD blocks and 72 sitemap entries.
- Existing responsive-image, product-viewer and metadata regression suite. All 12 retired product routes and both retired category routes reject access; page content, metadata, sitemap and new enquiries exclude the retired range. Historical enquiry records remain readable and can still be updated/exported.
- 56 enquiry/API/storage checks on each runtime's authentication implementation using an in-memory SQLite/D1 adapter, with synthetic identities only.
- Image zoom bounds, pinch geometry, centred scaling and nested-dialog scroll restoration checks.
- Complete backup verified with more than 200 records, equal timestamps, exact raw-field preservation, retired product IDs, empty data, owner authorization and interrupted-database failure handling.
- Removed 182 unused images (19.1 MiB), retaining every current product variant, homepage image and licensed date reference. The full image-reference audit passes after removal.
- 19 Cloudflare Access checks covering valid RSA tokens, tampering, issuer, audience, expiry, future claims, missing configuration, certificate failures and separate non-owner identity handling.
- Configuration validation for staging/production and invalid inputs, including mandatory owner configuration for production.
- Standalone five-stage Vinext/Vite production build. The earlier migration package also passed a Wrangler deployment dry-run. No real Cloudflare account was deployed and no production enquiry was submitted.

The source uses React 19.2.6, TypeScript 5.9.3, Next.js 16.3.4 APIs, Vinext 1.0.0-beta.5, Vite 8.0.13 and Wrangler 4.92.0. Keep the tested lockfile; Vinext is beta software. The export reuses the installed pinned dependencies for verification, rather than downloading a fresh independent dependency tree. A clean frozen-lockfile install should be performed in the destination environment.

No browser/Lighthouse run was available in this workspace. No Core Web Vitals score, live HTTP redirect/404 behavior, Search Console ownership, rich-results validation service result or search position is claimed. These are final-domain acceptance checks, not completed measurements. Google does not guarantee indexing or a first-place ranking from technical fixes.

## Remaining work in priority order

1. Choose the preferred final domain and connect the Cloudflare account. Deploy a noindex staging build, configure Access for owner paths, and verify form/inbox behavior on that host.
2. Transfer all existing enquiries securely. Use the complete owner JSON backup and compare its count and references with the destination database. The CSV remains limited to the latest 100. Do not retire the old database prematurely.
3. Connect the final domain, build with its canonical URL and enable indexing only at launch. Check HTTPS, apex/www redirects, production robots/sitemap, HTTP 404 responses and private endpoint access.
4. Set one-to-one permanent redirects at the old host after the new site and database are verified. Cloudflare DNS for the new domain cannot redirect a third-party `chatgpt.site` hostname. Retain redirects for at least one year where supported.
5. Verify Search Console ownership, submit the new sitemap and inspect priority English/Swedish product/category URLs. Use Change of Address if the old/new properties support it. Monitor impressions, clicks, indexing and errors through the move.
6. Measure mobile/desktop PageSpeed Insights and field Core Web Vitals when available. Fix measured bottlenecks; no invented score or automatic '100/100' claim.
7. Add confirmed product specifications and useful buyer information. Focus on Piarom/Mazafati dates and the dried-fruit range. Use actual search queries and customer questions to guide content within that range.
8. Build legitimate business visibility through supplier/trade links and consistent business details. Do not create a fictitious local address, ratings, certifications or doorway pages. Original supplied-product photography and verified specifications would strengthen trust beyond illustrative presentation images.

See [CLOUDFLARE-MIGRATION.md](CLOUDFLARE-MIGRATION.md) for the tested build/configuration commands and cutover checklist.

## Basis for the recommendations

- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google site move guidance: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Google Product snippet requirements: https://developers.google.com/search/docs/appearance/structured-data/product-snippet
- Cloudflare Access validation: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- Cloudflare D1 migrations: https://developers.cloudflare.com/d1/reference/migrations/
- Cloudflare custom domains: https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
- Web Vitals: https://web.dev/articles/vitals
