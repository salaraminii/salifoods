# Sali Foods — Cloudflare migration

Prepared 15 October 2026. This package preserves the current design, 23 products (21 dried fruits and two Iranian dates), seven categories, English/Swedish URLs and enquiry workflow. It is a standalone Cloudflare **Workers** application with D1, not a static Pages upload. The source uses React 19, TypeScript and Next.js App Router conventions, compiled by the pinned Vinext/Vite runtime. Vinext is a beta dependency: keep the tested lockfile and test changes on staging before upgrading.

## What is ready

- All website source and local images; no external image host is required.
- Domain-driven canonical, hreflang, sitemap, Open Graph and JSON-LD URLs.
- Staging defaults to noindex metadata and response headers; crawlers can read those directives. Private paths are disallowed in robots.txt. Production is explicitly enabled for the final domain.
- D1 schema migration for enquiries and rate limits.
- Cloudflare Access JWT verification at the Worker boundary and in the owner API. ChatGPT identity headers are not trusted in this build. Missing authentication configuration denies inbox access.
- Configuration validation and deployment guards against stale builds or placeholder database IDs.

No customer records, account credentials or live database are included. This does not deploy or move your domain by itself. Owner email, Access team URL and application audience are configuration values, not passwords. Keep API tokens and credentials outside Git.

## 1. Create a staging environment

Use Node 22.13+ and the pinned pnpm version. Extract the archive into a new directory, then:

```sh
npm install --global pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm exec wrangler login
pnpm exec wrangler whoami
pnpm exec wrangler d1 create salifoods-staging
```

Copy the real account ID and returned D1 UUID. Find the account's Workers subdomain in Cloudflare. Replace the capitalized values below; they are examples, not working credentials:

```sh
node scripts/configure-cloudflare.mjs --mode staging --url https://salifoods-staging.YOUR-SUBDOMAIN.workers.dev --account ACCOUNT_ID --database D1_UUID
pnpm run typecheck
node scripts/test-seo.mjs
node scripts/test-enquiries.mjs
node scripts/test-image-zoom.mjs
pnpm run db:migrate:local
pnpm run db:migrate:remote
pnpm run build
pnpm run deploy
```

The deploy script refuses the export's placeholder account/database configuration. Remote migration modifies only the selected database: verify the name and UUID first. Use a separate production D1 database so test enquiries do not enter your real inbox.

Staging is publicly reachable for testing; noindex is not access control. Do not place confidential product content on it. Owner inbox access is denied until Access and the owner identity are configured. To test the inbox, put staging on a temporary custom hostname and configure Access there, or use an Access-protected Workers.dev application if available in your account. Never remove JWT verification to bypass login.

## 2. Protect owner access

In Cloudflare Zero Trust, create a self-hosted Access application covering BOTH hostname paths `/admin` (including child paths) and `/api/admin/*`. An application with both public hostname entries can share one AUD tag. Allow only the owner's email through your selected identity provider or email one-time PIN. Do not protect the public catalogue or `/api/enquiries` with this policy.

Configure the team issuer, application AUD tag, and exact owner email using the same configure script:

```sh
node scripts/configure-cloudflare.mjs --mode staging --url https://STAGING-HOST --account ACCOUNT_ID --database D1_UUID --access-team https://TEAM.cloudflareaccess.com --access-aud APPLICATION_AUD --owner OWNER_EMAIL
pnpm run build
pnpm run deploy
```

The origin validates the RSA signature, issuer, audience, expiry, issued-at and optional not-before claims. It then matches the email to `OWNER_EMAIL`. Direct requests and spoofed ChatGPT headers cannot bypass these checks. Admin responses are private/no-store and noindex. Email notifications are still not connected; saved requests appear in the inbox, its latest-100 CSV export and the complete JSON backup.

## 3. Prepare the final domain

Choose the final preferred HTTPS hostname (apex or www) before building production. Add the domain to your Cloudflare account and follow its registrar/nameserver setup. Preserve existing MX, TXT, DKIM, SPF and other email/service records; moving DNS must not interrupt email. Check DNSSEC instructions at the registrar when changing nameservers.

Create the production D1 database and its migrations. Configure Access for the final hostname and both owner paths BEFORE making it the live enquiry destination. Then:

```sh
node scripts/configure-cloudflare.mjs --mode production --url https://YOUR-FINAL-DOMAIN --account ACCOUNT_ID --database PRODUCTION_D1_UUID --database-name salifoods --access-team https://TEAM.cloudflareaccess.com --access-aud APPLICATION_AUD --owner OWNER_EMAIL
pnpm run typecheck
node scripts/test-seo.mjs
node scripts/test-enquiries.mjs
pnpm run db:migrate:remote
pnpm run build
```

Optional: add `--google-verification VERIFICATION_TOKEN` to the configure command for Search Console HTML verification. DNS TXT verification is preferable for a domain property. The token is public. Every configure change requires a new build.

The production configuration creates the preferred hostname as a Workers custom domain, disables workers.dev and preview URLs, and enables indexing. Review the selected domain, account and database, then run `pnpm run deploy`. The hostname must belong to a zone you control in that Cloudflare account. DNS and TLS readiness still need verification after deployment. Add an edge redirect from the alternative www/apex hostname to the preferred one; the Worker also redirects noncanonical origins that reach it.

## 4. Move existing enquiries safely

The existing ChatGPT-hosted database is NOT the new D1 database. In the signed-in owner inbox, use **Download complete backup** (`/api/admin/backup`) to download every enquiry as JSON, including raw item JSON, IDs, timestamps and statuses. The separate CSV remains a latest-100 convenience export. The complete backup uses paginated reads and has no 100-record cap. Do not assume its existing database ID is reusable in your Cloudflare account.

Keep any export encrypted/private and outside this repository. Import only the `enquiries` data into the already migrated production schema, preserving IDs, timestamps, statuses and item JSON. Do not replay table-creation SQL over existing tables. Temporary rate-limit counters need not move. Compare record counts and references, test the owner inbox and CSV export, and perform a final data catch-up after the old enquiry endpoint is closed or redirected. The backup is read-only and not an atomic snapshot of edits made during its download. Take the final backup after stopping old-site submissions/edits, or reconcile a final catch-up before declaring a zero-data-loss cutover.

Browser localStorage is origin-scoped: visitors' unsent product selections cannot transfer automatically to a new hostname. A submitted enquiry is durable in the old database until explicitly migrated.

## 5. Launch checks and SEO handover

1. Verify HTTPS and the preferred domain. Test `/en`, `/sv`, representative products, all categories, image zoom, mobile menus and a deliberately nonexistent URL (must be HTTP 404).
2. Check page source for final-domain canonicals, reciprocal hreflang and JSON-LD. Check `robots.txt`, `sitemap.xml` and the absence of production noindex headers. Keep staging noindex.
3. Submit an identifiable test enquiry and confirm its reference appears once in D1 and the owner inbox. Test retry behavior, status updates and CSV. Remove test records via authorized database access.
4. Test signed-in owner access and signed-out/other-user denial. Verify `/api/admin/*` is protected as well as the inbox page.
5. Configure permanent one-to-one redirects from old public URLs to the same paths on the final domain. The old host must serve them: Cloudflare DNS for your domain does not control `chatgpt.site`. If the old hosting platform cannot provide redirects, retain it until a supported redirect/domain arrangement is resolved. Do not publish a second indefinitely indexable copy.
6. Verify old/new Search Console properties where ownership permits, submit the final-domain sitemap, use Change of Address where supported, and inspect representative URLs. A sitemap helps discovery; it does not guarantee indexing or rankings.
7. Run PageSpeed Insights/Lighthouse on mobile and desktop after deployment; inspect real field Core Web Vitals when data becomes available. Target LCP <=2.5s, INP <=200ms and CLS <=0.1 at the 75th percentile. This package has no measured live scores.
8. Watch search impressions, clicks, crawl errors, redirects and enquiry failures after launch. Keep the old-host redirects for at least one year. Retain a restorable old build and a database backup for rollback; account for new enquiries before reverting.

Do not enable aggressive HTML caching for the owner inbox or APIs. Cloudflare's static assets can cache normally; test form traffic before adding cache rules. No paid plan or subscription is assumed by this package; check the chosen account's current quotas and features.

## Ongoing visibility work

Technical SEO is prepared, but search positions depend on relevance, real product information and reputation. Prioritize useful English/Swedish category and product content, genuine batch/specification data (when confirmed), original supplier/product photographs with usage rights, and links from legitimate suppliers and trade listings. Use search queries and enquiries to choose future content. Avoid invented prices, certifications, ratings or stock claims. Quote-only Product markup here deliberately omits offers/reviews, so Google Product rich results should not be expected.

The active catalogue focuses exclusively on dried fruits and Iranian dates (Piarom and Mazafati Bam). Retired product URLs are not offered and return not-found responses. Historical enquiry records are retained; new enquiries accept only the current catalogue.

## Official references

- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google site migration: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Google Product snippet requirements: https://developers.google.com/search/docs/appearance/structured-data/product-snippet
- Cloudflare Access JWT validation: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- Cloudflare D1 migrations: https://developers.cloudflare.com/d1/reference/migrations/
- Vinext runtime: https://github.com/cloudflare/vinext

- Cloudflare custom domains: https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
- Web Vitals thresholds: https://web.dev/articles/vitals
