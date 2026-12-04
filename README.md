# UNIQUE AND AUTHORISED DATA SHOP (UADS) — Core Website

This is the consolidated UADS development project.

## Project structure
- `server.js` — Express + SQLite backend and API routes
- `public/index.html` — public customer-facing UADS homepage
- `public/app.html` — customer account, orders, refunds, support and administrator application shell
- `public/play-games.html` — exact Play and Learn Games page supplied by the owner
- `public/agent-dashboard.html`, `public/agent-store.html`, `public/agents.html` — agent application, dashboard and storefront pages
- `admin-extras.js` — administrator security, reports and receipt features
- `totp.js` — authenticator-app two-step login
- `package.json` — runtime dependencies and test commands
- `*-test.js` — static and SQLite checks

## Core business decisions
- UADS full business name must be visible to customers.
- Initial catalogue: MTN Ghana, 1GB–30GB. Telecel and AT remain unavailable until separately verified and configured.
- Supplier integration is intentionally postponed until the core system is tested.
- Delivery is manual. The website does not send data automatically.
- Recipient checks validate Ghana mobile format and common MTN prefixes only. They do not prove a SIM is active, eligible, or currently on MTN.
- Agent earnings use Option A: agent selling price minus UADS base price. Earnings are not final until delivery is confirmed and refunds are excluded.
- Unconfirmed paid orders enter the automatic refund workflow after 8 hours. The exact recorded Paystack payment amount is requested. A queued or processing refund is not a completed refund; completion requires provider confirmation.

## Administrator privacy
- There is no administrator link on the public homepage.
- `/admin` deliberately returns Not Found.
- The private entry path is configured by the server environment variable `ADMIN_PORTAL_PATH`. If not set, the development default is `/uads-owner-console`. It is not linked publicly and sends noindex/no-cache headers.
- The entry path is not a security boundary. Administrator data and actions are protected by the separate administrator login, HttpOnly session cookie and server-side `auth('admin')` checks.
- Enable authenticator-app two-step login immediately after the first authorized administrator login.
- Use a strong unique administrator password. Never put credentials, OTPs, Paystack keys or database secrets in GitHub, browser files or chat.
- The customer/admin app shell is noindex and no-store. Do not expose admin links in public navigation or customer messages.

## Functional scope present in this project
- Customer registration/login and account session
- Product catalogue and owner-managed MTN prices
- Order creation and duplicate-order protection
- Paystack test-mode checkout, webhook signature checking and transaction verification
- Customer order history and public reference-only order tracking
- Delivery timing fields, manual delivery confirmation, failure history and manual retry
- Customer refund requests and delivery disputes
- Eight-hour automatic refund queue and Paystack refund processing
- Customer in-app notifications and support tickets
- Agent application, approval, login, storefront, agent prices and Option A earnings
- Business settings, announcements, system alerts, monitoring and local SQLite backups
- Admin password change, optional TOTP setup, activity log, CSV export and profit report
- Play and Learn Games

## Setup and tests
- Node.js 22.13+ is required for `node:sqlite`.
- Install with `npm install`.
- Run `npm test`.
- Start with `npm start`.

Do not use live payment credentials during testing. The payment initialization route currently accepts Paystack test keys only. Store keys in private host environment settings. Do not accept real customer payments until runtime, payment, refund, backup/restore and mobile-browser tests have passed.

## Known launch blockers
1. Full runtime/API and browser end-to-end tests still need to run in a normal Node.js environment after dependencies install.
2. Paystack test credentials and webhook configuration must be set and tested privately.
3. Customer password-reset delivery is not connected to email or SMS.
4. SMS/email/WhatsApp outbound notifications are not connected; notifications are in-app only.
5. SIM active/eligibility verification is not available without a verified carrier/supplier interface.
6. Supplier API and automatic data fulfilment are not connected, by design.
7. A separate off-server backup and successful restore drill are still required.
8. Actual wholesale costs, retail prices, policies, support contacts and tax/accounting treatment must be verified by the business owner with an authorized adult.
9. The package has not been deployed to Render. A live deployment and production smoke test have not been verified.

## Morning update — 4 December 2026
The shared customer/account/administrator interface now uses the UADS green/orange brand palette in both light and dark mode. A theme regression test is included in `npm run test:static`. The latest morning static suite passed all 111 checks. Runtime HTTP tests still require installing the declared npm dependencies in a normal Node.js environment; see `IMPLEMENTATION-REPORT.md` for exact verification limits.


Afternoon update (4 December 2026): administrator entry-path static regression checks are included in `admin-portal-static-test.js` and `npm run test:static`.


## Upgrade history

See `UPGRADE-LOG.md` for the cumulative, dated record of changes in each delivered ZIP.

### Afternoon session — 4 December 2026
- Added `admin-portal-static-test.js` and included it in `npm run test:static`.
- The test checks private administrator route configuration and validation, the hidden public `/admin` route, noindex/no-store response headers, redirect to the administrator screen, separate admin API login, and the two-step authentication prompt.
- Verification recorded: 119 static checks passed; SQLite dispute and backup smoke tests passed.
- Runtime authentication and live deployment remain unverified. See `IMPLEMENTATION-REPORT.md` and `UPGRADE-LOG.md`.


### Evening session — 4 December 2026
- Updated the agent dashboard, public agent directory and agent storefront to the UADS green/orange brand palette, removing the remaining legacy pink tokens from those pages.
- Added `agent-portal-static-test.js` to `npm run test:static`. It checks the agent application endpoint, rate limit, active-account login rule, application/status UI, customer registration in agent checkout, storefront links and theme consistency.
- The new agent portal regression checks passed 12/12. The expanded static suite now contains 131 checks.
- The agent application form was already present in `public/agent-dashboard.html`; applicants submit an application and must wait for administrator approval before agent login becomes available.
- Full agent registration/approval/login and customer checkout remain unverified at runtime. This evening package has not been deployed.
