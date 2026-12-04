# UADS Deployment Guide — Render

## Before deployment
This project uses SQLite. It needs persistent storage. Review current Render charges before creating or changing a service. Keep the existing database and its persistent disk; do not delete it during an update.

## GitHub update
1. Extract the complete ZIP.
2. Upload the contents at the project root to the `UADS-UNIQUE` repository, preserving the `public/` folder structure.
3. Do not upload `.env`, database files, customer exports, Paystack keys, administrator passwords or backup files.
4. Commit the changes to the intended deployment branch.

## Private Render environment settings
Set or confirm these in Render's private Environment page:
- `NODE_ENV=production`
- `DB_FILE=/var/data/uads.sqlite`
- `UADS_BACKUP_DIR=/var/data/backups`
- `ADMIN_EMAIL` — authorized administrator email used to seed the first admin account
- `ADMIN_PASSWORD` — strong unique initial administrator password
- `ADMIN_PORTAL_PATH` — choose a private unlinked route such as a long random path. It is not a substitute for password and two-step authentication.
- `PUBLIC_URL` — exact HTTPS website URL
- `PAYSTACK_SECRET_KEY` — test key only for sandbox testing; do not configure a live key in this prototype

Do not send these values to ChatGPT or put them in GitHub. After the first successful admin login, change the initial password and enable authenticator-app two-step login.

## Administrator entry
The public homepage contains no administrator link. `/admin` returns Not Found. The owner entry route is the value of `ADMIN_PORTAL_PATH`; the development default is `/uads-owner-console`. The login form is still protected by server-side authentication. A hidden URL alone is not security.

## Verify after deployment
1. Open the public homepage and confirm that customers see only customer services, available catalogue prices, announcements, tracking, agent access and Play Games.
2. Confirm `/admin` returns Not Found.
3. Open your privately configured `ADMIN_PORTAL_PATH` and sign in.
4. Enable two-step login; verify a wrong code is rejected.
5. Confirm an unauthenticated browser cannot read `/api/admin/*`.
6. Test customer registration/login, order creation, Paystack test checkout and webhook verification.
7. Test agent application, admin approval, agent login, storefront pricing and Option A earnings.
8. Test paid-order manual delivery, tracking, delivery dispute and refund request.
9. In sandbox only, test the eight-hour refund queue and provider confirmation. Never mark a refund complete without provider confirmation.
10. Create a backup, copy it off-server securely and perform a restore drill on a separate test database.
11. Test the site on mobile.

## Current limits
Supplier integration and automatic delivery remain disabled intentionally. MTN prefix checking is not SIM-active verification. Customer notifications are in-app only; SMS/email/WhatsApp delivery is not connected. Customer password reset is not deliverable until an email/SMS provider is configured. Do not accept real customer payments or promise automatic delivery until all launch blockers are cleared.
