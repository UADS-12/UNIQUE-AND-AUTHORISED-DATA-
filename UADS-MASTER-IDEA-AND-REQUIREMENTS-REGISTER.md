# UADS Master Ideas and Requirements Register

**Applies to:** Project 1 reference/testing ZIP and, after approval, Project 2 official website.

## Mandatory carry-forward rule

Every new idea, correction, requirement, policy decision and previously agreed feature must be recorded in this register or the linked detailed register before it is considered complete. Every new ZIP must carry forward the latest approved source plus all non-superseded requirements, tests, implementation notes and known blockers. Never silently drop a feature or idea when preparing a new package.

For each item, use one of these states: **Planned / Designed / Built / Connected / Tested / Deployed / Blocked / Deferred / Superseded**. A UI, configuration field or mocked test is not proof of a working external integration. A feature is not complete until its relevant end-to-end test is recorded.

## Project separation

- Project 1 is the reference/testing project. Continue using it to implement and verify features.
- Project 2 is the future official website with a new repository and separate hosting service.
- The official project must be created from an approved, verified ZIP. Do not rely on the old reference repository being identical to the ZIP.
- Project 1 is explicitly the experimental reference website. Owner-approved experiments may be deployed to its existing Render service after source reconciliation, tests and rollback preparation. Project 2 remains a separate future repository and service.


## Eight business-growth and trust features — 2026-12-07 (v1.4.19)

| # | Requirement | Current status | Evidence / remaining limits |
|---|---|---|---|
| 1 | Local SEO landing pages for Accra and Kumasi | Built; static-tested | Unique pages, homepage links and sitemap included. Search indexing/ranking not measured. |
| 2 | Public service-status page | Built; static-tested | Sanitized endpoint reports website/database and payment/delivery configuration. No continuous provider transaction probe. |
| 3 | Customer delivery timeline | Built; static-tested | Existing protected tracking API plus public page shows Paid/Sent/Delivered timestamps only when recorded. Browser/API runtime not tested. |
| 4 | 30-day customer win-back list | Built; static-tested | Admin-only; marketing opt-in required; WhatsApp link only, no automated sending. Consent data quality not independently audited. |
| 5 | Sales by hour and day | Built; static-tested | Paid-order aggregation, selected date by hour and 30-day weekday pattern. Runtime/database verification pending. |
| 6 | Ready-made campaign templates | Built; static-tested | School reopening, Black Friday and Christmas presets; saved drafts create disabled promo codes for review. No campaign is activated automatically. |
| 7 | Monthly agent statement | Built; static-tested | Authenticated agent scope; paid/delivered sales, commission, withdrawals and CSV export. Not statutory accounting/tax statement. |
| 8 | Agent mini-lessons and completion badge | Built; static-tested | Authenticated progress persisted in SQLite; badge only after all lesson records complete. Runtime test pending. |

All eight are **Built** in the v1.4.19 source package. Focused tests: 16/16 static checks and 5/5 SQLite behavior checks; full static regression suite passes and source JavaScript syntax checks pass. Authenticated HTTP/browser runtime and Project 1 Render deployment remain pending.

## Core business and product requirements

- Customer-facing full business name: **UNIQUE AND AUTHORISED DATA SHOP (UADS)**.
- Ghana mobile data business; MTN initial priority, with Telecel and AT network support only when package mappings and prices are verified.
- Bundle catalogue target: 1GB–30GB; UADS controls retail prices.
- Customer registration/login, guest checkout, order creation, order history, public reference-only tracking, customer notifications and support.
- Ghana mobile-number format validation. Do not claim SIM activity or eligibility verification without a documented and tested provider capability.
- Customer, agent/reseller and administrator experiences must remain separate and role-protected.
- Agent Option A earnings: agent selling price minus UADS base price; earnings only final after verified delivery and refund exclusions.
- Approved green/orange/pink visual palette and responsive mobile experience.
- Play and Learn Games remain part of the agreed product scope; preserve the agreed game selection and exclusions from the prior game requirements.

## Payments, refunds and financial controls

- Paystack is the current selected payment provider; additional payment methods may be considered later.
- Keep sandbox and live configuration separate. Never accept live payments until signed webhooks, reconciliation, refund paths, durable database storage and backup/restore have been verified.
- Current automatic refund eligibility threshold: **13 hours** after payment confirmation for eligible undelivered orders. This supersedes older 5-hour and 8-hour versions.
- Admin may initiate a manual full refund without waiting for the automatic threshold, subject to verified paid order and transaction reference.
- Refund amount must match the exact recorded payment amount.
- A refund is Completed only after provider confirmation. Uncertain supplier submissions must be reconciled before refunding to avoid both data delivery and money refund.
- Refund workflow statuses and reasons must remain auditable; rejected requests require a reason.

## Supplier and delivery requirements

- DataPlug/JustBuy is a candidate supplier integration, subject to independent verification of provider identity, current API contract, credentials, endpoints and webhook signing.
- UADS owns customers, orders, payments, pricing and administration; supplier integration performs only authorised supply/delivery functions.
- Automatic supplier delivery stays disabled until a real, safe end-to-end order lifecycle test passes.
- Signed webhook verification, idempotency, supplier order references, status polling/reconciliation and duplicate-purchase protection are required.
- Track payment-confirmed, supplier-requested and delivery-confirmed times; calculate customer wait and supplier duration; report averages, fastest/slowest, pending age, delivery success, supplier performance and daily trends.
- Show honest live order status and elapsed wait to customers; do not fabricate SIM verification or delivery success.

## Administration, security and operations

- One protected administrator portal; no public admin link. `/admin` remains unavailable as an alternate entry.
- Server-side authentication and role checks for every protected route; unknown roles fail closed.
- Authenticator-app two-step login, secure sessions, audit logs and privacy-safe reporting.
- Admin-managed prices, business settings, announcements, customer support, agent controls, order tracking, refunds, finance reports and operational monitoring.
- Health monitoring covers website/server, database, payments, orders, delivery, refunds, support, backups and supplier integration when configured.
- Backup and restore must be independently verified. A backup on the same ephemeral host is not disaster recovery.
- Render Free remains the reference service plan; do not upgrade, create paid resources or deploy Blueprints without explicit approval by the authorised account holder.


## New owner-approved upgrade ideas — 2026-12-07 (v1.4.13 work)

These eight requirements are now part of the permanent UADS carry-forward register. Their inclusion here does not mean every integration is already implemented or live.

1. **Off-server backups (highest priority):** daily encrypted backups to an approved external destination such as Google Drive or a separately managed database. Must include retention, access controls, integrity checks, restore drills and alerting. Same-host backups are not disaster recovery.
2. **Health-check route:** minimal `/health` endpoint for service/database reachability. It must not expose secrets, customer data or provider diagnostics. An uptime pinger is for monitoring only; it must not be represented as a guaranteed way to keep Render Free awake or bypass platform sleep behaviour.
3. **Compression and caching:** gzip/Brotli for suitable text responses, validators and short revalidation caching for public static assets. Authenticated pages, APIs, payment and admin responses must remain private/no-store. Test over slow mobile connections and verify no stale prices or personal data are cached.
4. **First-run setup checklist and CSV price upload:** owner-only setup progress for catalogue prices, business/WhatsApp contacts, Paystack sandbox test and verified backup/restore. CSV import must validate headers, bundle sizes, networks, duplicate rows, prices and all-or-nothing application; provide preview and rollback. Never accept real payments as part of a setup wizard.
5. **Mobile Money checkout priority:** make the Paystack-supported Mobile Money option prominent where available, while accurately showing provider-supported methods and preserving secure provider checkout. Do not collect MoMo PINs or OTPs.
6. **Wrong-number/network warning:** show a confirmation step before payment. Prefix-based network inference must be labelled as an estimate because number portability can make prefixes misleading. Only a verified provider result may be described as confirmed. Customer must confirm recipient number and selected bundle network.
7. **Stuck-order alerts:** flag paid orders still undelivered after 30 minutes, with admin visibility and an auditable alert. This early warning does not alter the 13-hour automatic refund eligibility threshold or authorise an automatic refund.
8. **Agent QR and WhatsApp status artwork:** generate a per-agent storefront QR and shareable daily price artwork from current approved prices. QR destinations must be validated UADS storefront URLs; artwork must show generation time and avoid stale prices.

### v1.4.14 off-site backup implementation update

- Google Drive backup module: **Built**. Creates an AES-256-GCM encrypted copy before upload; encryption key is separate from the Drive account credentials.
- OAuth token refresh, Drive upload, download-after-upload, authenticated decryption and SHA-256 comparison: **Built and mocked-tested**.
- Admin-only manual off-site backup endpoint and bearer-token scheduled trigger endpoint: **Built**. The scheduled trigger must be called by a separately configured external scheduler; an in-process timer is not relied on because Render Free can sleep.
- Environment-variable placeholders and operator setup/recovery documentation: **Built**. No secrets are included.
- Google Drive account, OAuth credentials, encryption key, scheduler token and live upload: **Not connected / Not tested**. An authorised adult account holder must configure these privately.
- Production restore drill, retention policy automation, backup alerts on real provider failures and full disaster-recovery procedure: **Not tested / Not complete**. Do not mark backups production-ready until these pass.

### v1.4.13 implementation status

- `/health`: **Built** as a minimal database reachability check; static route test added. Live Render health-check configuration and runtime verification remain **Not tested / Not deployed**.
- Stuck-order detection: **Built** as a 30-minute admin system finding, excluding delivered/failed/cancelled/refund-locked orders. Database/runtime regression test still required.
- Static asset cache headers and ETag/Last-Modified: **Built** with 5-minute max-age and mandatory revalidation. Authenticated `/app.html` remains `no-store`.
- Compression: **Planned / Blocked** pending a verified dependency and lockfile update; not claimed as enabled.
- Off-server backup: v1.4.14 module and endpoints built; external credentials and live restore remain unverified. First-run checklist and validated CSV price import: **Built / Unit-tested / Static-tested in v1.4.16**; authenticated Express/browser/production runtime still **Not tested**. MoMo-first checkout guidance: **Built / static-tested in v1.4.17**. It recommends Mobile Money when available on the Paystack hosted page, does not claim availability, and never collects PINs/OTPs. Live Paystack channel availability and hosted checkout remain **Not connected / Not tested**. Recipient-number/network warning improvements and agent QR/status artwork remain **Planned**.
- No Google Drive/Postgres credentials or external storage has been configured. No production database was copied.

## OpenAI integration requirements

- OpenAI is an assistant/analysis capability; UADS remains authoritative for all business records and actions.
- API key must remain server-side in private host configuration; never commit it or place it in browser code.
- Customer and admin endpoints remain separately authenticated and rate-limited.
- Customer messages sent to the AI must be disclosed to the customer; warn users not to submit private account/payment information.
- Admin prompts receive aggregate operational metrics only, not customer names, phone numbers, emails, order references or payment credentials.
- AI must not execute payments, refunds, order changes, price changes, supplier purchases, SIM checks or delivery confirmations.
- Use the OpenAI Responses API for new development, stateless `store:false` unless an approved data-retention design changes this, and no tools/function calls until separately designed and reviewed.
- Report token usage when returned, distinguish key-present from live-connection-tested, handle quota/rate/credential/timeout errors, and keep a human review step for recommendations.
- A mocked test is not a live connection. A real authorised API call, account usage/billing confirmation and production-log review are required before marking OpenAI Connected or Tested.

## Current release record — v1.4.14

- Encrypted Google Drive backup module, authenticated manual/scheduled endpoints, download/decrypt/checksum verification and configuration documentation added.
- Mocked Google Drive flow tests pass; no live Google Drive credentials or upload configured.
- Production restore, retention automation and scheduled external caller remain outstanding.

## Historical release record — v1.4.12

- OpenAI assistant transport upgraded to Responses API (`/v1/responses`).
- Stateless request mode (`store:false`) and Responses output/usage parsing implemented.
- No tools or UADS record-changing actions enabled.
- Mocked OpenAI module tests: 10/10 passed.
- OpenAI integration static checks: 13/13 passed.
- Full static regression suite: passed.
- SQLite schema/migration, dispute, backup smoke and isolated restore checks passed; admin-security, receipt/profit and guest-checkout tests are blocked because Express dependencies are absent in the test workspace.
- Real OpenAI key, account usage/billing, live API request and production logs remain unverified.

## Carry-forward checklist for every future ZIP

- [ ] Start from the latest approved ZIP, not an assumed GitHub copy.
- [ ] Preserve every existing feature and test unless explicitly superseded.
- [ ] Review this register, `UADS-COMPLETION-REGISTER.md`, `NEW-IDEAS-ROADMAP.md`, `UPGRADE-LOG.md`, and all detailed requirements.
- [ ] Add each new idea and correction to the register and detailed implementation/test docs.
- [ ] Update version, lockfile, release notes, tests, checksums and manifest together.
- [ ] Report Planned / Designed / Built / Connected / Tested / Deployed accurately.
- [ ] Record blocked tests and integrations honestly.
- [ ] Keep secrets, real customer data, production databases and backups out of ZIP/Git.
- [ ] Do not call a package production-ready or deploy it without all applicable launch gates passing.

### v1.4.13 verification record

- Static regression suite: passed.
- Health/cache/stuck-order static checks: 9/9 passed.
- Stuck-order SQL fixture test: passed.
- SQLite schema, dispute and backup/restore checks: passed.
- Admin-security, receipt/profit and guest-checkout HTTP runtime tests: blocked by missing Express dependency in this workspace.
- Live hosting configuration, external backup, compression performance and all planned checkout/agent UI work remain unverified/not deployed.


### v1.4.15 compression and cache improvement

- **Built:** native Node.js zlib static-asset compression for eligible public text assets; negotiates Brotli or gzip; adds `Vary: Accept-Encoding`; enforces a 1 MiB buffering ceiling; skips API routes, `/app.html`, private/no-store/no-transform responses, range requests, HEAD requests, already-encoded responses, non-text assets and small files. Existing 5-minute public asset cache revalidation remains in place.
- **Tested:** 18/18 dedicated middleware tests cover encoding negotiation, decompression equality, bypass rules, Vary preservation, size ceiling and cache privacy exclusions.
- **Not tested:** full Express HTTP/runtime integration, real browser transfer-size measurements, slow-network performance, Render behavior and production logs.
- **Not deployed:** GitHub and Render unchanged. No dependency added; Node.js built-in `zlib` is used.


### v1.4.16 first-run setup and CSV catalogue import

- First-run checklist: **Built** as owner-authenticated admin API and dashboard UI. It reports configuration evidence and deliberately does not treat configured Paystack credentials as a completed sandbox transaction or manual delivery as supplier readiness. **Static-tested**; authenticated HTTP/browser runtime remains unverified.
- CSV price import: **Built** for MTN, Telecel and AT. Preview, row validation, duplicate detection, exact-preview SHA-256 confirmation, all-or-nothing SQLite transaction and rollback are implemented. MTN stock/price alerts are preserved; agent-specific prices are not overwritten.
- CSV tests: parser/validation **10/10**, SQLite transaction/upsert/rollback **4/4**, setup static checks **13/13**.
- Production catalogue import: **Not performed**. No real customer prices were changed.


### v1.4.17 Mobile Money-first checkout guidance

- **Built:** customer payment guide recommends Mobile Money and tells customers to select it on Paystack only if shown as available. Hosted Paystack remains the payment processor; no unsupported channel is forced in the API request.
- **Built:** UADS explicitly states it never asks for or receives a Mobile Money PIN/OTP. Pending-payment warning tells customers not to pay again while status is uncertain.
- **Built:** payment URL navigation accepts HTTPS Paystack domains only.
- **Tested:** 12/12 static safety checks.
- **Not connected / Not tested:** actual Paystack Mobile Money channel availability, merchant account capability, browser checkout, sandbox transaction and webhook end-to-end.
