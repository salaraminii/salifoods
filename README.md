# Sali Foods – B2B website for dried fruit and dates

**Live site:** [salifoods.com](https://salifoods.com)

![Sali Foods home page](docs/screenshot.jpg)

Sali Foods sells dried fruit and dates to food businesses in Sweden.
This repository contains the full website: product catalogue, articles,
enquiry list, quote form and a private owner inbox.

## Features

- Product catalogue with 24 products in 7 product families.
- Two languages: English and Swedish, with separate URLs (`/en`, `/sv`).
- Enquiry list: the visitor adds products, then sends one quote request.
- Owner inbox at `/admin`. Cloudflare Access protects it. The server
  checks the Access JWT (signature, issuer, audience and expiry).
- Enquiries and rate limits are stored in Cloudflare D1 (SQLite).
- SEO: canonical URLs, hreflang, sitemap, Open Graph, JSON-LD and `llms.txt`.
- IndexNow script tells search engines when pages change.
- GitHub Actions run a daily health check of the live site.

## Tech stack

| Part | Tool |
|---|---|
| UI | React 19, TypeScript, Next.js App Router conventions |
| Build and runtime | Vinext (Vite) on Cloudflare Workers |
| Database | Cloudflare D1 with Drizzle ORM |
| Styling | Tailwind CSS, shadcn/ui |
| CI | GitHub Actions |

## Project structure

```
app/          pages, API routes (enquiries, admin) and layouts
components/   shared UI components
db/           database schema (Drizzle)
migrations/   D1 SQL migrations
scripts/      build, deploy, health check, SEO and enquiry tests
tests/        test entry points and fixtures
docs/         deployment guide and SEO audit
```

## Run locally

You must have Node.js 22.13 or later and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm run db:migrate:local
pnpm dev
```

Run the checks:

```sh
pnpm run typecheck
node scripts/test-seo.mjs
node scripts/test-enquiries.mjs
```

## Deploy

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the full Cloudflare
staging and production guide.

## About this project

I designed and built this site for my own company, Sali Foods. I used AI
coding assistants (Claude, ChatGPT) to write much of the code. I wrote the
specifications, tested each change and deployed the site.

Author: [Salar Amini](https://www.linkedin.com/in/salar-amini/)
