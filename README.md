# Recoverly — Shopify App Store version
Converted from Stripe version (Taiwan cannot use Stripe payouts) 2026-12-18.

## Research (2026-12-18, Shopify docs + current guides)
- Partner account: free to create (Taiwan developers can register; payout via Shopify Partner payouts — confirm payout method/country in Partner Dashboard at signup).
- App Store registration: one-time $19 USD per Partner account (needs App development + Manage financials permissions; declare Associated Developer Accounts).
- Revenue share: keep 100% of first $1,000,000 USD lifetime gross app revenue (from 2025-01-01), 85% above; 2.9% processing fee + tax; possible Regulatory Operating Fee in some regions.
- Billing: MUST use Shopify App Pricing (default, Partner Dashboard plans) or Billing API. Off-platform billing not allowed.
- Tech: GraphQL Admin API only for new public apps, latest App Bridge + session tokens, embedded, compliance webhooks (customers/data_request, customers/redact, shop/redact) returning 401 on invalid HMAC.
- Protected customer data: reading orders/customers needs access request in Partner Dashboard BEFORE submitting review.
- Review: Draft → Submitted → Reviewed/Paused → Published; automated checks + human review; no official timeline (plan weeks, possibly 2-3 rounds). Emergency developer contact required. Test instructions/credentials for reviewers incl. paid features.

## Built
- shopify.app.toml (embedded, minimal scopes read_orders/read_customers/read_fulfillments, compliance webhooks, api 2026-07)
- Full Remix template: vite.config.js, app/root.jsx, entry.server/client,
  app/db.server.js, prisma/schema.prisma (Session) + migrations/0_init,
  routes _index / auth.$ / auth.login / app.jsx (AppProvider+NavMenu) /
  app._index / app.billing / webhooks.app.uninstalled / webhooks.compliance /
  healthz; Dockerfile (node:20-slim, migrate deploy at start), .env.example
- app/shopify.server.js (AppStore distribution, Prisma session storage,
  Billing API plans Starter $29 / Growth $49 / Scale $99, 14-day trial)
- app/lib/core.cjs engine adapted Shopify: 7 chargeback reasons, evidence/response, dunning, health, revenue-at-risk, tiers $29/$49/$99
- demo/ + recoverly-shopify-demo.zip (index+privacy), logo.png, LISTING.md
- test/core.test.cjs — 13/13 pass; build + smoke verified 2026-12-18
  (see DEPLOY-AND-SUBMIT-CHECKLIST.md)

## Honest limits
Guidance/drafts only; merchant submits in Shopify admin; bank decides; no win/recovery guarantee. Align retries with subscription app. Not yet deployed or run against a live Partner account/dev store — Northflank Sandbox project "recoverly" exists; deploy per NORTHFLANK-DEPLOY.md, then install on turtle-english, protected-data approval before review. Not submitted to Shopify.

## User steps
1. Create Shopify Partner account (partners.shopify.com) with danielenglish19960118@gmail.com; confirm Taiwan payout method.
2. Pay $19 App Store registration in Partner Dashboard.
3. Create app in Dev Dashboard, paste client_id into shopify.app.toml, set production domain.
4. Deploy (host + DB), `shopify app deploy`, test on development store install/uninstall/reinstall/plan change.
5. Request protected customer data access; set App Pricing plans $29/$49/$99 + 14-day trial.
6. Fill listing from LISTING.md, upload logo/screenshots, reviewer test instructions, submit review.

## Update 2026-12-18
Partner org Turtle English, app Recoverly created (461749223425), client_id in toml,
dev store turtle-english, $19 registration PAID (one-time). See DEPLOY-AND-SUBMIT-CHECKLIST.md
and PROTECTED-DATA-REQUEST.md. Scaffold build-out completed and verified
locally 2026-12-18; Northflank Sandbox project "recoverly" created.
Not deployed/submitted yet — next step is the Northflank deploy.
