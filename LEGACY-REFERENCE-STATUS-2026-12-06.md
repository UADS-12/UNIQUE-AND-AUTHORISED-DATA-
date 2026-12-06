# Legacy repository status — 6 December 2026

## Repository role
This repository, `UADS-12/UNIQUE-AND-AUTHORISED-DATA-`, is retained as a historical/reference source. The active master application is `UADS-12/UNIQUE-`.

## Comparison findings
- The primary repository's `server.js` and `admin-extras.js` are materially newer than the legacy files.
- `totp.js` is identical between repositories.
- Legacy `play-games.html` is byte-for-byte identical to primary `public/play-games.html`; no copy is needed.
- Legacy `agents.html` is byte-for-byte identical to primary `public/agents.html`.
- Legacy `agent-dashboard.html` and `agent-store.html` are older than the corresponding primary public pages.
- Legacy documentation refers to an 8-hour automatic refund threshold. The current UADS policy is 13 hours; do not use the old wording for current operations.

## Handling instructions
1. Do not deploy this legacy repository as the active UADS service.
2. Do not merge its older server or administrator code over the primary implementation.
3. Use individual legacy pages or logic as references only after checking compatibility with the current primary server routes and data model.
4. Preserve this branch as a review/reference record. No production deployment or default-branch change is intended.

## Verification limits
The review compared GitHub source files and blob identities. It did not execute either application or verify production services.
